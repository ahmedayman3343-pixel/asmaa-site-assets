/* af block 1 */
(function(){
 'use strict';
 var channel='https://www.youtube.com/channel/UCQR_FQtZPf2EHxHyvGrnulw';
 var videos=[{"id":"HLeP6oD1TYU","title":"أسرار بئر الحرمان لأول مرة! 🔥 | مناقشة تكشف ما لم يُقل عن الرواية"},{"id":"VrV-hdchbug","title":"بعد 100 عام.. اكتشاف السر الغامض في رواية المسخ! 😱 | فرانز كافكا"},{"id":"KsT94zQY0mQ","title":"بودكاست رعب حقيقي.. 6 أشخاص وكتّاب رعب يكشفون أخطر حكاياتهم!"},{"id":"t8mm98CGOVA","title":"كيف تختار دار نشر ناجحة؟ أسرار لا يعرفها الكتّاب الجدد!"},{"id":"xyXz7aPQKJY","title":"كشف أسرار الغرفة 207 | تحليل رواية د. أحمد خالد توفيق"},{"id":"9I9UV9fZDno","title":"مناقشة جحيم العابرين.. الرواية التي حيّرت القرّاء | أسامة المسلم"},{"id":"w972yi3VB-g","title":"ماذا حدث في شلاتين؟ | مناقشة رواية النهش للكاتبة شيرين هنائي"},{"id":"5Xt3MCsJSt8","title":"كفاح طيبة لنجيب محفوظ.. حين تحوّل التاريخ إلى ملحمة وطنية"},{"id":"3N22ClbGRUE","title":"هل تستحق ماجدولين القراءة؟ | Bookast مع د. أسماء فؤاد"},{"id":"uiS7LT94mKs","title":"نادي القراءة: مناقشة رواية فتاة الياقة الزرقاء"},{"id":"skLnvTpFvrA","title":"إسلام عادل يكشف أسرار الفويس أوفر والروايات الصوتية"},{"id":"iQ9xWIwZVGE","title":"عمرو عبد الحميد يكشف أسرار عوالمه لأول مرة | لقاء خاص مع د. أسماء فؤاد"}];
 var formatter;
 try{formatter=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});}catch(e){}
 function dayNumber(date){
  if(formatter&&formatter.formatToParts){
   var parts={};formatter.formatToParts(date).forEach(function(p){parts[p.type]=p.value;});
   return Math.floor(Date.UTC(+parts.year,+parts.month-1,+parts.day)/86400000);
  }
  return Math.floor(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())/86400000);
 }
 var selectedDay=-1,current;
 function selectToday(){
  var day=dayNumber(new Date());
  if(day!==selectedDay){selectedDay=day;current=videos[((day%videos.length)+videos.length)%videos.length];}
  window.afYoutubeDailyURL='https://www.youtube.com/watch?v='+current.id;
  return current;
 }
 function linkToVideo(a){
  a.href=window.afYoutubeDailyURL;a.target='_blank';a.rel='noopener noreferrer';
  a.removeAttribute('onclick');a.setAttribute('data-af-youtube-video','true');
 }
 function refresh(){
  selectToday();
  document.querySelectorAll('a[data-decode-podcast],a[data-af-youtube-video],#af-mobile-nav [data-af-destination="podcast"]').forEach(linkToVideo);
  document.querySelectorAll('[data-af-youtube-title]').forEach(function(e){e.textContent=current.title;});
  document.querySelectorAll('img[data-af-youtube-thumb]').forEach(function(img){
   if(!img.dataset.afYoutubeErrorReady){
    img.dataset.afYoutubeErrorReady='true';
    img.addEventListener('error',function(){img.style.setProperty('visibility','hidden','important');});
    img.addEventListener('load',function(){img.style.removeProperty('visibility');});
    if(img.complete&&!img.naturalWidth)img.style.setProperty('visibility','hidden','important');
   }
   var src='https://i.ytimg.com/vi/'+current.id+'/hqdefault.jpg';
   if(img.getAttribute('src')!==src)img.src=src;
   img.alt=current.title;
  });
  document.querySelectorAll('[data-af-youtube-watch]').forEach(function(a){a.setAttribute('aria-label','شاهد على يوتيوب: '+current.title+' — يفتح في نافذة جديدة');});
 }
 function openDirect(index){
  selectToday();
  var ep=typeof index==='number'&&index>=0&&index<videos.length?videos[index]:current;
  var url='https://www.youtube.com/watch?v='+ep.id;
  window.open(url,'_blank','noopener,noreferrer');
  // Explicit links are used throughout; this alias supports existing external widgets.
  return url;
 }
 selectToday();
 window.decodeOpenPodcastModal=function(){return openDirect();};
 window.openPodcastModal=window.decodeOpenPodcastModal;
 function init(){
  refresh();
  // Header/dropdown widgets are built by other DOMContentLoaded listeners.
  setTimeout(refresh,0);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh();});
  window.addEventListener('pageshow',refresh);
  window.addEventListener('focus',refresh);
  setInterval(function(){if(!document.hidden&&selectedDay!==dayNumber(new Date()))refresh();},30000);
  var root=document.getElementById('header-wrapper');
  if(root){var observer=new MutationObserver(function(records){if(records.some(function(r){return r.type==='childList';}))refresh();});observer.observe(root,{childList:true,subtree:true});}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 3 */
!function(){"use strict";function e(){var e=document.documentElement,t=innerWidth,s=screen.width,n=navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=600&&t<=1400&&s>0&&t>1.3*s&&CSS.supports("zoom","2")?t/s:1,a=t/n,i=a<1200,o=i&&a>600,c=e.classList.contains("af-app-mobile")!==i||e.classList.contains("af-tablet")!==o;e.classList.toggle("af-app-mobile",i),e.classList.toggle("af-tablet",o),e.classList.toggle("af-phone-desktop",n>1.3),e.style.setProperty("--af-phone-scale",String(n)),c&&window.dispatchEvent(new Event("afappmodechange"))}e(),addEventListener("resize",e,{passive:!0}),addEventListener("orientationchange",e,{passive:!0})}();

/* af block 6 */
(function(){
    try {
      var urlEl = document.getElementById('decode-schema-url');
      var titleEl = document.getElementById('decode-schema-title');
      var descEl = document.getElementById('decode-schema-desc');
      var imgEl = document.getElementById('decode-schema-img');

      var pageUrl = (urlEl && urlEl.getAttribute('content')) || window.location.href.split('?')[0];
      var rawTitle = (titleEl && titleEl.getAttribute('content')) || document.title || 'د. أسماء فؤاد';
      var rawDesc = (descEl && descEl.getAttribute('content')) || '';
      if (!rawDesc || !rawDesc.trim()) {
        rawDesc = 'مراجعة وقراءة تحليلية بقلم د. أسماء فؤاد.';
      }
      var rawImg = (imgEl && imgEl.getAttribute('content')) || 'https://files.catbox.moe/srbs9k.png';

            // Clean whitespace and linebreaks safely
      rawTitle = rawTitle.replace(/\s+/g, ' ').trim();
      rawDesc = rawDesc.replace(/\s+/g, ' ').trim();

      // 1. BlogPosting Schema (Bulletproof JSON-LD with JSON.stringify)
      var blogPosting = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": pageUrl
        },
        "headline": rawTitle,
        "description": rawDesc,
        "image": [rawImg],
        "inLanguage": "ar-EG",
        "author": {
          "@type": "Person",
          "name": "د. أسماء فؤاد",
          "url": "https://www.dr-asmaa-fouad.com/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "موقع د. أسماء فؤاد",
          "logo": {
            "@type": "ImageObject",
            "url": "https://files.catbox.moe/srbs9k.png"
          }
        }
      };

      // 2. BreadcrumbList Schema
      var breadcrumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "الرئيسية",
            "item": "https://www.dr-asmaa-fouad.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": rawTitle,
            "item": pageUrl
          }
        ]
      };

      // v47: richer BlogPosting (dates, section, author id) read from the page once it is ready
      blogPosting.author["@id"] = "https://www.dr-asmaa-fouad.com/#author";
      blogPosting.isPartOf = {"@id": "https://www.dr-asmaa-fouad.com/#website"};
      function injectLd() {
        try {
          var d = document.querySelector('abbr.published[itemprop~="datePublished"]');
          var m = document.querySelector('abbr.published[itemprop~="dateModified"]');
          var iso = d && d.getAttribute('title');
          if (iso) { blogPosting.datePublished = iso; blogPosting.dateModified = (m && m.getAttribute('title')) || iso; }
          var tags = document.querySelectorAll('.post-labels a[rel="tag"], a[rel="tag"]');
          if (tags.length) {
            var sec = []; for (var i = 0; i < tags.length && i < 5; i++) { var t = tags[i].textContent.replace(/\s+/g, ' ').trim(); if (t && sec.indexOf(t) < 0) sec.push(t); }
            if (sec.length) blogPosting.articleSection = sec;
          }
          var s1 = document.createElement('script');
          s1.type = 'application/ld+json';
          s1.text = JSON.stringify(blogPosting);
          document.head.appendChild(s1);
          var s2 = document.createElement('script');
          s2.type = 'application/ld+json';
          s2.text = JSON.stringify(breadcrumbs);
          document.head.appendChild(s2);
        } catch(e2) {}
      }
      if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', injectLd); } else { injectLd(); }
    } catch(e) {}
  })();

/* af block 7 */
var no_image = "https://3.bp.blogspot.com/-Yw8BIuvwoSQ/VsjkCIMoltI/AAAAAAAAC4c/s55PW6xEKn0/s1600-r/nth.png";
var month_format = [, "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
var more_text = "اقرأ المزيد";
var related_number = 3;
var comments_text = "<span>أضف </span>تعليقًا";
var pagenav_prev = "السابق";
var pagenav_next = "التالي";

/* af block 8 */
(function(){
 function checkSlider(){
   var wrap=document.querySelector('.featured-slider-wrap');
   if(!wrap)return;
   var has=wrap.querySelector('#slider_post li, #slider_post .owl-item, #slider_post .label_with_thumbs li');
   if(has)wrap.classList.add('asmaa-slider-ready');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){
   var i=0,t=setInterval(function(){checkSlider();if(++i>=12)clearInterval(t);},500);
 });else{var i=0,t=setInterval(function(){checkSlider();if(++i>=12)clearInterval(t);},500);}
})();

/* af block 9 */
(function(){
 function init(){
  var button=document.getElementById('asmaa-random-post'),status=document.getElementById('asmaa-random-status');
  if(!button||!status)return;
  button.addEventListener('click',async function(){
   if(button.disabled)return;
   button.disabled=true;status.textContent='بنختار لك مقالًا…';
   var controller=new AbortController(),timer=setTimeout(function(){controller.abort();},12000);
   try{
    async function feed(start){
     var response=await fetch('/feeds/posts/default?alt=json&max-results=1&start-index='+start,{signal:controller.signal});
     if(!response.ok)throw Error('feed');return (await response.json()).feed||{};
    }
    var first=await feed(1),total=Number((first.openSearch$totalResults||{}).$t);
    if(!Number.isSafeInteger(total)||total<1)throw Error('empty');
    var index=1+Math.floor(Math.random()*total),selected=index===1?first:await feed(index);
    var entry=(selected.entry||[])[0],link=entry&&(entry.link||[]).find(function(x){return x.rel==='alternate';});
    if(!link)throw Error('empty');
    var url=new URL(link.href,location.origin);
    if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))throw Error('url');
    status.textContent='جاري فتح المقال…';window.location.assign(url.href);
   }catch(error){status.textContent='تعذّر اختيار مقال الآن. جرّب مرة أخرى أو اختار أحد الأقسام فوق.';}
   finally{clearTimeout(timer);button.disabled=false;}
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 11 */
(function(){
 'use strict';
 document.documentElement.classList.add('af-performance-v26');
 var feeds=new Map();
 window.afFeedJSON=function(path,options){
  options=options||{};
  var url=new URL(path,location.origin);url.searchParams.sort();var key=url.href;
  if(url.origin!==location.origin||options.signal)return fetch(path,options).then(function(r){if(!r.ok)throw Error('feed');return r.json();});
  if(feeds.has(key))return feeds.get(key);
  var promise=fetch(path,options).then(function(r){if(!r.ok)throw Error('feed');return r.json();}).catch(function(error){feeds.delete(key);throw error;});
  feeds.set(key,promise);return promise;
 };
 window.afPerfVisible=function(element,work){
  if(!element)return;
  var started=false;function start(){if(started)return;started=true;work();}
  if('IntersectionObserver'in window){var observer=new IntersectionObserver(function(entries){if(entries.some(function(e){return e.isIntersecting;})){observer.disconnect();start();}},{rootMargin:'100px'});observer.observe(element);}
  else if(document.readyState==='complete')setTimeout(start,0);else window.addEventListener('load',start,{once:true});
 };
 window.afPerfImageURL=function(src){
  if(typeof src!=='string'||!/(?:blogger\.googleusercontent\.com|\bbp\.blogspot\.com)/.test(src))return src;
  return src.replace(/\/(?:s(\d+)(?:-c)?|w(\d+)-h(\d+)[^/]*)\//,function(part,s,w,h){var size=+(s||w);return size>=320&&size<=960?part:'/s640/';});
 };
})();

/* af block 15 */
(function(){
     function initDeCodeDropdowns(){
       var widget = document.getElementById('LinkList100');
       if(!widget) return;
       var rawUl = widget.querySelector('ul#nav-menu1');
       if(!rawUl) return;
       var rawLis = rawUl.querySelectorAll(':scope > li');
       if(!rawLis.length) return;

       var parents = [];
       var currentParent = null;

       rawLis.forEach(function(li){
         var a = li.querySelector('a');
         if(!a) return;
         var text = (a.textContent || a.innerText || '').trim();
         var href = a.getAttribute('href') || '#';
         var isPodcast = (text.indexOf('بودكاست') !== -1);

         if(text.indexOf('_') === 0){
           var subName = text.substring(1).trim();
           if(currentParent){
             currentParent.subs.push({
               name: subName,
               href: isPodcast ? (window.afYoutubeDailyURL || 'https://www.youtube.com/watch?v=HLeP6oD1TYU') : href,
               isPodcast: isPodcast
             });
           }
         } else {
           currentParent = {
             name: text,
             href: isPodcast ? (window.afYoutubeDailyURL || 'https://www.youtube.com/watch?v=HLeP6oD1TYU') : href,
             isPodcast: isPodcast,
             subs: []
           };
           parents.push(currentParent);
         }
       });

       var newUl = document.createElement('ul');
       newUl.id = 'nav-menu1';
       newUl.setAttribute('itemscope', '');
       newUl.setAttribute('itemtype', 'http://schema.org/SiteNavigationElement');

       parents.forEach(function(p){
         var pLi = document.createElement('li');
         pLi.setAttribute('itemprop', 'name');
         if(p.subs.length > 0) pLi.classList.add('hasSub');

         var pA = document.createElement('a');
         pA.setAttribute('itemprop', 'url');
         pA.setAttribute('href', p.href);
         if(p.isPodcast){
           pA.setAttribute('data-decode-podcast', 'true');
           pA.setAttribute('target', '_blank');
pA.setAttribute('rel', 'noopener noreferrer');
         }
         pA.innerHTML = p.name + (p.subs.length > 0 ? ' <i class="fa fa-angle-down decode-menu-arrow"></i>' : '');
         pLi.appendChild(pA);

         if(p.subs.length > 0){
           var subUl = document.createElement('ul');
           subUl.className = 'sub-menu';
           p.subs.forEach(function(s){
             var sLi = document.createElement('li');
             var sA = document.createElement('a');
             sA.setAttribute('href', s.href);
             if(s.isPodcast){
               sA.setAttribute('data-decode-podcast', 'true');
               sA.setAttribute('target', '_blank');
sA.setAttribute('rel', 'noopener noreferrer');
             }
             sA.textContent = s.name;
             sLi.appendChild(sA);
             subUl.appendChild(sLi);
           });
           pLi.appendChild(subUl);
         }

         newUl.appendChild(pLi);
       });

       var cnt = widget.querySelector('.widget-content') || widget;
       cnt.innerHTML = '';
       cnt.appendChild(newUl);
       document.documentElement.classList.add('af-nav-ready');
     }

     if(document.readyState === 'loading'){
       document.addEventListener('DOMContentLoaded', initDeCodeDropdowns);
     } else {
       initDeCodeDropdowns();
     }
   })();

/* af block 17 */
(function(){
          function splitAndPlaceMidAd() {
            var adUnit = document.getElementById('decode-mid-ad-unit');
            if (!adUnit) return;
            if (adUnit.getAttribute('data-placed') === 'true') return;

            var postBody = document.querySelector('.post-body.entry-content, .post-body, [itemprop="articleBody"]');
            if (!postBody) return;

            // Ensure we don't count adUnit if it's already inside
            if (adUnit.parentNode === postBody) {
              adUnit.setAttribute('data-placed', 'true');
              return;
            }

            // Strategy 1: Substantial Paragraphs (<p>) with readable text
            var paragraphs = Array.from(postBody.querySelectorAll('p')).filter(function(p) {
              if (p.closest('.decode-book-stage') || p.closest('.decode-ad-container')) return false;
              var txt = (p.textContent || '').trim();
              return txt.length > 25;
            });

            var targetNode = null;

            if (paragraphs.length >= 2) {
              // Halfway paragraph
              var midIdx = Math.floor(paragraphs.length / 2) - 1;
              if (midIdx < 0) midIdx = 0;
              targetNode = paragraphs[midIdx];
            } else {
              // Strategy 2: Direct text block children (divs, headings, blockquotes)
              var blocks = Array.from(postBody.children).filter(function(el) {
                if (el === adUnit || el.classList.contains('decode-book-stage') || el.classList.contains('decode-ad-container')) return false;
                var tag = (el.tagName || '').toLowerCase();
                if (['script', 'style', 'meta', 'link'].indexOf(tag) !== -1) return false;
                return (el.textContent || '').trim().length > 30;
              });

              if (blocks.length >= 2) {
                var midBlock = Math.floor(blocks.length / 2) - 1;
                if (midBlock < 0) midBlock = 0;
                targetNode = blocks[midBlock];
              } else {
                // Strategy 3: Break by <br> tags (raw text format)
                var brs = Array.from(postBody.querySelectorAll('br'));
                if (brs.length >= 4) {
                  targetNode = brs[Math.floor(brs.length / 2)];
                }
              }
            }

            if (targetNode && targetNode.parentNode) {
              targetNode.parentNode.insertBefore(adUnit, targetNode.nextSibling);
              adUnit.setAttribute('data-placed', 'true');
            } else {
              postBody.appendChild(adUnit);
              adUnit.setAttribute('data-placed', 'true');
            }

            // If an uninitialized AdSense unit is inside, trigger push
            try {
              if (window.adsbygoogle && adUnit.querySelector('ins.adsbygoogle:not([data-adsbygoogle-status])')) {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
              }
            } catch(e) {}
          }

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', splitAndPlaceMidAd);
          } else {
            splitAndPlaceMidAd();
          }
          window.addEventListener('load', splitAndPlaceMidAd);
          setTimeout(splitAndPlaceMidAd, 350);
          setTimeout(splitAndPlaceMidAd, 1200);
        })();

/* af block 18 */
(function(){
  var wrap=document.getElementById('af-rel-wrap');
  if(!wrap){return;}
  var grid=document.getElementById('af-rel-grid');
  if(!grid){return;}
  var labels=[];
  var nodes=wrap.querySelectorAll('.af-rel-label');
  for(var i=0;i<nodes.length;i++){
    var raw=(nodes[i].textContent||'').trim();
    if(!raw){continue;}
    var parts=raw.split('،').join(',').split(',');
    for(var p=0;p<parts.length;p++){var qq=parts[p].trim().replace(/[.]+$/,''); if(qq&&labels.indexOf(qq)<0){labels.push(qq);}}
  }
  if(!labels.length){wrap.style.display='none';return;}
  var seen={};
  function norm(u){u=(u||'').split('?')[0].split('#')[0]; while(u.length&&u.charAt(u.length-1)==='/'){u=u.slice(0,-1);} return u;}
  seen[norm(location.href)]=1;
  function fetchLabel(l){
    return fetch('/feeds/posts/summary/-/'+encodeURIComponent(l)+'?alt=json&max-results=8',{credentials:'same-origin'})
      .then(function(r){return r.ok?r.json():null;})
      .catch(function(){return null;});
  }
  function esc(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function build(){
    if(grid.getAttribute('data-done')){return;}
    grid.setAttribute('data-done','1');
    var jobs=[];
    for(var k=0;k<labels.length&&k<2;k++){jobs.push(fetchLabel(labels[k]));}
    Promise.all(jobs).then(function(res){
      var items=[];
      for(var r=0;r<res.length;r++){
        var d=res[r];
        if(!d||!d.feed||!d.feed.entry){continue;}
        for(var j=0;j<d.feed.entry.length;j++){items.push(d.feed.entry[j]);}
      }
      var html='',count=0;
      for(var q=0;q<items.length&&count<3;q++){
        var e=items[q],link=null,links=e.link||[];
        for(var z=0;z<links.length;z++){if(links[z].rel==='alternate'){link=links[z].href;break;}}
        if(!link){continue;}
        if(seen[norm(link)]){continue;}
        seen[norm(link)]=1;count++;
        var title=e.title&&e.title.$t?e.title.$t:'';
        var th=e.media$thumbnail&&e.media$thumbnail.url?e.media$thumbnail.url:'';
        if(th){th=th.replace(new RegExp('[/]s[0-9]+(-c)?[/]'),'/s320/').replace(new RegExp('=s[0-9]+(-c)?$'),'=s320');}
        var ds='';
        if(e.published&&e.published.$t){var dt=new Date(e.published.$t); if(!isNaN(dt)){ds=dt.getDate()+'/'+(dt.getMonth()+1)+'/'+dt.getFullYear();}}
        html+='<a class="af-rel-card" href="'+esc(link)+'">'+(th?'<img class="af-rel-thumb" src="'+esc(th)+'" alt="" width="64" height="64" loading="lazy" decoding="async"/>':'')+'<span class="af-rel-txt"><span class="af-rel-t">'+esc(title)+'</span><span class="af-rel-d">'+ds+'</span></span></a>';
      }
      if(!count){
        fetch('/feeds/posts/default?alt=json&max-results=12',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;}).then(function(d){
          if(!d||!d.feed||!d.feed.entry){wrap.style.display='none';return;}
          var h2='',c2=0;
          for(var q2=0;q2<d.feed.entry.length&&c2<3;q2++){
            var e2=d.feed.entry[q2],l2=null,L2=e2.link||[];
            for(var z2=0;z2<L2.length;z2++){if(L2[z2].rel==='alternate'){l2=L2[z2].href;break;}}
            if(!l2||seen[norm(l2)]){continue;}
            seen[norm(l2)]=1;c2++;
            var t2=e2.title&&e2.title.$t?e2.title.$t:'';
            var th2=e2.media$thumbnail&&e2.media$thumbnail.url?e2.media$thumbnail.url:'';
            if(th2){th2=th2.replace(new RegExp('[/]s[0-9]+(-c)?[/]'),'/s320/');}
            var d2='';
            if(e2.published&&e2.published.$t){var dt2=new Date(e2.published.$t); if(!isNaN(dt2)){d2=dt2.getDate()+'/'+(dt2.getMonth()+1)+'/'+dt2.getFullYear();}}
            h2+='<a class="af-rel-card" href="'+esc(l2)+'">'+(th2?'<img class="af-rel-thumb" src="'+esc(th2)+'" alt="" width="64" height="64" loading="lazy" decoding="async"/>':'')+'<span class="af-rel-txt"><span class="af-rel-t">'+esc(t2)+'</span><span class="af-rel-d">'+d2+'</span></span></a>';
          }
          if(!c2){wrap.style.display='none';return;}
          grid.innerHTML=h2;
        });
        return;
      }
      grid.innerHTML=html;
    }).catch(function(){wrap.style.display='none';});
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){if(en[0]&&en[0].isIntersecting){io.disconnect();build();}},{rootMargin:'600px'});
    io.observe(wrap);
  }else{build();}
})();

/* af block 19 */
(function(){
  var box=document.getElementById('af-install'); if(!box){return;}
  var btn=document.getElementById('af-install-btn');
  var steps=document.getElementById('af-install-steps');
  var ua=navigator.userAgent||'';
  var isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var isAndroid=/Android/i.test(ua);
  var isPhone=isIOS||isAndroid||/Mobile/i.test(ua);
  var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(standalone||!isPhone){return;}
  var androidSteps='من كروم: اضغط النقط الثلاث فوق يمين المتصفح، بعدين «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
  var iosSteps='من سفاري: اضغط زر المشاركة، بعدين «إضافة إلى الشاشة الرئيسية»، وبعدين «إضافة».';
  var deferred=null;
  box.removeAttribute('hidden');
  if(isIOS){ btn.style.display='none'; steps.textContent=iosSteps; steps.style.display='block'; }
  else { steps.textContent=androidSteps; steps.style.display='none'; }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;});
  window.addEventListener('appinstalled',function(){document.documentElement.className+=' af-installed';box.setAttribute('hidden','hidden');});
  btn.addEventListener('click',function(){
    if(deferred){ deferred.prompt(); deferred.userChoice.then(function(){deferred=null;box.setAttribute('hidden','hidden');}); return; }
    steps.style.display='block';
  });
})();

/* af block 20 */
(function(){
  var host=document.getElementById('graphcomment');
  if(!host||host.getAttribute('data-af-gc')==='1'){return;}
  host.setAttribute('data-af-gc','1');
  var uid=host.getAttribute('data-uid')||location.pathname;
  var hdr=document.querySelector('.af-header, #af-header, header');
  var hh=hdr?Math.round(hdr.getBoundingClientRect().height):0;
  var __semio__params={graphcommentId:'drasmaafouadsite',behaviour:{uid:uid,url:(document.querySelector('link[rel=canonical]')||{}).href||location.href.split('?')[0].split('#')[0]},integration:{theme:'light',font:'Tajawal',fixedHeaderHeight:hh}};
  function look(){try{if(window.__semio__gcSetLang){__semio__gcSetLang('ar');}if(window.__semio__gcLightTheme){__semio__gcLightTheme('#c2410c');}}catch(e){}}
  function __semio__onload(){__semio__gc_graphlogin(__semio__params);look();}
  window.addEventListener('message',function(ev){try{var frame=host.querySelector('iframe');if(!frame||ev.source!==frame.contentWindow||!/^https:\/\/(?:[a-z0-9-]+\.)?graphcomment\.com$/.test(ev.origin)){return;}var m=typeof ev.data==='string'?JSON.parse(ev.data):ev.data;if(m&&(m.name==='gc-ready'||m.name==='gc-loaded')){look();}}catch(e){}});
  var gc=document.createElement('script');
  gc.type='text/javascript';gc.async=true;gc.defer=true;gc.onload=__semio__onload;
  gc.src='https://integration.graphcomment.com/gc_graphlogin.js?'+Date.now();
  (document.head||document.body).appendChild(gc);
})();

/* af block 22 */
(function(){
function wire(cardId, trackSel, prevSel, nextSel){
  var c=document.getElementById(cardId); if(!c) return;
  var tr=c.querySelector(trackSel), pr=c.querySelector(prevSel), nx=c.querySelector(nextSel);
  if(!tr||!pr||!nx) return;
  var step=function(){var f=tr.firstElementChild;return f?(f.getBoundingClientRect().width+8):tr.clientWidth*0.9;};
  nx.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:'smooth'});});
  pr.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:'smooth'});});
}
wire('af-yt-carousel-v24','.af-ytc-track','.af-ytc-prev','.af-ytc-next');
})();

/* af block 23 */
(function(){
 'use strict';
 function init(){
  if(document.documentElement.classList.contains('af-center-widgets-v30'))return;
  var anchor=document.getElementById('asmaa-explore');
  var listing=document.body&&(document.body.classList.contains('index')||document.body.classList.contains('archive'));
  if(!anchor&&!listing)return;
  var region=document.getElementById('af-main-extras-v30');
  if(!region){
   var host=anchor&&anchor.parentElement||document.getElementById('Blog1')||document.getElementById('main');
   if(!host)return;
   region=document.createElement('div');region.id='af-main-extras-v30';
   region.innerHTML='<div id="af-main-quote-slot-v30"></div><section id="af-main-widgets-v30" aria-label="المشاهدة والمتابعة ومختارات القراءة"><div class="af-main-widget-slot-v30" data-af-main-widget="sidetabs"></div><div class="af-main-widget-slot-v30" data-af-main-widget="PopularPosts1"></div></section>';
   if(anchor)anchor.after(region);else host.appendChild(region);
  }
  var origins=[];
  function move(node,destination){
   if(!node||!destination)return false;
   origins.push(node.parentElement);
   if(typeof destination.moveBefore==='function'){
    try{destination.moveBefore(node,null);return true;}catch(error){}
   }
   destination.appendChild(node);return true;
  }
  var quote=document.getElementById('LinkList62'),quoteSlot=document.getElementById('af-main-quote-slot-v30');
  if(!move(quote,quoteSlot)&&quoteSlot)quoteSlot.hidden=true;
  region.querySelectorAll('[data-af-main-widget]').forEach(function(slot){
   var node=document.getElementById(slot.getAttribute('data-af-main-widget'));
   if(!move(node,slot))slot.hidden=true;
  });
  origins.forEach(function(origin){
   if(origin&&origin.id==='sidebar'&&!origin.querySelector('.widget'))origin.setAttribute('data-af-main-empty-v30','true');
  });
  var tabTitles={};
  function tabLabels(){
   region.querySelectorAll('#sidetabs .menu-tab a').forEach(function(link){
    var target=(link.getAttribute('href')||'').slice(1),panel=document.getElementById(target);
    var heading=panel&&panel.querySelector('.widget > h2.title');
    var label=heading&&(heading.textContent||'').replace(/\s+/g,' ').trim();
    if(label)tabTitles[target]=label;else label=tabTitles[target]||'';
    if(label&&link.textContent!==label)link.textContent=label;
   });
  }
  // The legacy tabs collect every nested heading. Use the widget title alone
  // after their normal initialization, keeping the original tab links/listeners.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(tabLabels,0);},{once:true});else tabLabels();
  var tabMenu=region.querySelector('#sidetabs .menu-tab');
  if(tabMenu&&window.MutationObserver)new MutationObserver(tabLabels).observe(tabMenu,{childList:true,subtree:true});
  tabLabels();
  document.documentElement.classList.add('af-center-widgets-v30');
 }
 // All original widget nodes precede this parser-time initializer. Moving them
 // before DOMContentLoaded keeps their native listeners and deferred providers.
 init();
})();

/* af block 24 */
// News Ticker plugin ~ URL: http://jonmifsud.com/open-source/jquery/jquery-webticker
(function(e){function n(e,t){var s=e.data("settings");if(typeof t==="undefined")t=false;if(t){i(e)}var o=r(e);e.animate(o.css,o.time,"linear",function(){e.css(s.direction,"0");n(e,true)})}function r(e){var t=e.data("settings");var n=e.children().first();var r=Math.abs(-e.css(t.direction).replace("px","").replace("auto","0")-n.outerWidth(true));var t=e.data("settings");var i=r*1e3/t.speed;var s={};s[t.direction]=e.css(t.direction).replace("px","").replace("auto","0")-r;return{css:s,time:i}}function i(e){var t=e.data("settings");e.css("transition-duration","0s").css(t.direction,"0");var n=e.children().first();if(n.hasClass("webticker-init"))n.remove();else e.children().last().after(n)}function s(e,t){if(typeof t==="undefined")t=false;if(t){i(e)}var n=r(e);var s=n.time/1e3;s+="s";e.css(n.css).css("transition-duration",s)}function o(t,n,r){var i;e.get(t,function(t){var s=e(t);s.find("item").each(function(){var t=e(this),n={title:t.find("title").text(),link:t.find("link").text()};listItem="<li><a href='"+n.link+"'>"+n.title+"</a></li>";i+=listItem});r.webTicker("update",i,n)})}function u(t){var n=t.data("settings");t.width("auto");var r=0;t.children("li").each(function(){r+=e(this).outerWidth(true)});if(r<t.parent().width()||t.children().length==1){if(n.duplicate){itemWidth=Math.max.apply(Math,t.children().map(function(){return e(this).width()}).get());while(r-itemWidth<t.parent().width()||t.children().length==1){var i=t.children().clone();t.append(i);r=0;t.children("li").each(function(){r+=e(this).outerWidth(true)});itemWidth=Math.max.apply(Math,t.children().map(function(){return e(this).width()}).get())}}else{var s=t.parent().width()-r;s+=t.find("li:first").width();var o=t.find("li:first").height();t.append('<li class="ticker-spacer" style="width:'+s+"px;height:"+o+'px;"></li>')}}if(n.startEmpty){var o=t.find("li:first").height();t.prepend('<li class="webticker-init" style="width:'+t.parent().width()+"px;height:"+o+'px;"></li>')}r=0;t.children("li").each(function(){r+=e(this).outerWidth(true)});t.width(r+200);widthCompare=0;t.children("li").each(function(){widthCompare+=e(this).outerWidth(true)});while(widthCompare>=t.width()){t.width(t.width()+200);widthCompare=0;t.children("li").each(function(){widthCompare+=e(this).outerWidth(true)})}}var t=function(){var e=document.createElement("p").style,t=["ms","O","Moz","Webkit"];if(e["transition"]=="")return true;while(t.length)if(t.pop()+"Transition"in e)return true;return false}();var a={init:function(r){r=jQuery.extend({speed:50,direction:"left",moving:true,startEmpty:true,duplicate:false,rssurl:false,hoverpause:true,rssfrequency:0,updatetype:"reset"},r);return this.each(function(){jQuery(this).data("settings",r);var i=jQuery(this);i.addClass("newsticker");var a=i.wrap("<div class='mask'></div>");a.after("<span class='tickeroverlay-left'>&nbsp;</span><span class='tickeroverlay-right'>&nbsp;</span>");var f=i.parent().wrap("<div class='tickercontainer'></div>");u(i);if(r.rssurl){o(r.rssurl,r.type,i);if(r.rssfrequency>0){window.setInterval(function(){o(r.rssurl,r.type,i)},r.rssfrequency*1e3*60)}}if(t){i.css("transition-duration","0s").css(r.direction,"0");s(i,false);i.on("transitionend webkitTransitionEnd oTransitionEnd otransitionend",function(t){if(!i.is(t.target)){return false}s(e(this),true)})}else{n(e(this))}if(r.hoverpause){i.hover(function(){if(t){var n=e(this).css(r.direction);e(this).css("transition-duration","0s").css(r.direction,n)}else jQuery(this).stop()},function(){if(jQuery(this).data("settings").moving){if(t){s(e(this),false)}else{n(i)}}})}})},stop:function(){var n=e(this).data("settings");if(n.moving){n.moving=false;return this.each(function(){if(t){var r=e(this).css(n.direction);e(this).css("transition-duration","0s").css(n.direction,r)}else e(this).stop()})}},cont:function(){var r=e(this).data("settings");if(!r.moving){r.moving=true;return this.each(function(){if(t){s(e(this),false)}else{n(e(this))}})}},update:function(t,n,r,i){n=n||"reset";if(typeof r==="undefined")r=true;if(typeof i==="undefined")i=false;if(typeof t==="string"){t=e(t)}var s=e(this);s.webTicker("stop");var o=e(this).data("settings");if(n=="reset"){s.html(t);s.css(o.direction,"0");u(s)}else if(n=="swap"){s.children("li").addClass("old");for(var a=0;a<t.length;a++){id=e(t[a]).data("update");match=s.find('[data-update="'+id+'"]');if(match.length<1){if(r){if(s.find(".ticker-spacer:first-child").length==0&&s.find(".ticker-spacer").length>0){s.children("li.ticker-spacer").before(t[a])}else{s.append(t[a])}}}else s.find('[data-update="'+id+'"]').replaceWith(t[a]);}s.children("li.webticker-init, li.ticker-spacer").removeClass("old");if(i)s.children("li").remove(".old");stripWidth=0;s.children("li").each(function(){stripWidth+=e(this).outerWidth(true)});s.width(stripWidth+200)}s.webTicker("cont")}};e.fn.webTicker=function(t){if(a[t]){return a[t].apply(this,Array.prototype.slice.call(arguments,1))}else if(typeof t==="object"||!t){return a.init.apply(this,arguments)}else{e.error("Method "+t+" does not exist on jQuery.webTicker")}}})(jQuery);

// SelectNav.js - by: https://github.com/lukaszfiszer/selectnav.js
window.selectnav=function(){"use strict";var e=function(e,t){function c(e){var t;if(!e)e=window.event;if(e.target)t=e.target;else if(e.srcElement)t=e.srcElement;if(t.nodeType===3)t=t.parentNode;if(t.value)window.location.href=t.value}function h(e){var t=e.nodeName.toLowerCase();return t==="ul"||t==="ol"}function p(e){for(var t=1;document.getElementById("selectnav"+t);t++);return e?"selectnav"+t:"selectnav"+(t-1)}function d(e){a++;var t=e.children.length,n="",l="",c=a-1;if(!t){return}if(c){while(c--){l+=o}l+=" "}for(var v=0;v<t;v++){var m=e.children[v].children[0];if(typeof m!=="undefined"){var g=m.innerText||m.textContent;var y="";if(r){y=m.className.search(r)!==-1||m.parentNode.className.search(r)!==-1?f:""}if(i&&!y){y=m.href===document.URL?f:""}n+='<option value="'+m.href+'" '+y+">"+l+g+"</option>";if(s){var b=e.children[v].children[1];if(b&&h(b)){n+=d(b)}}}}if(a===1&&u){n='<option value="">'+u+"</option>"+n}if(a===1){n='<select class="selectnav" id="'+p(true)+'">'+n+"</select>"}a--;return n}e=document.getElementById(e);if(!e){return}if(!h(e)){return}if(!("insertAdjacentHTML"in window.document.documentElement)){return}document.documentElement.className+=" js";var n=t||{},r=n.activeclass||"active",i=typeof n.autoselect==="boolean"?n.autoselect:true,s=typeof n.nested==="boolean"?n.nested:true,o=n.indent||"-",u=n.label||"Menu",a=0,f=" selected ";e.insertAdjacentHTML("afterend",d(e));var l=document.getElementById(p());if(l.addEventListener){l.addEventListener("change",c)}if(l.attachEvent){l.attachEvent("onchange",c)}return l};return function(t,n){e(t,n)}}();$(document).ready(function(){selectnav('nav-menu1');});

// Timeago jQuery plugin ~ URL: http://timeago.yarp.com
(function(e){if(typeof define==="function"&&define.amd){define(["jquery"],e)}else{e(jQuery)}})(function(e){function r(){var n=i(this);var r=t.settings;if(!isNaN(n.datetime)){if(r.cutoff==0||Math.abs(o(n.datetime))<r.cutoff){e(this).text(s(n.datetime))}}return this}function i(n){n=e(n);if(!n.data("timeago")){n.data("timeago",{datetime:t.datetime(n)});var r=e.trim(n.text());if(t.settings.localeTitle){n.attr("title",n.data("timeago").datetime.toLocaleString())}else if(r.length>0&&!(t.isTime(n)&&n.attr("title"))){n.attr("title",r)}}return n.data("timeago")}function s(e){return t.inWords(o(e))}function o(e){return(new Date).getTime()-e.getTime()}e.timeago=function(t){if(t instanceof Date){return s(t)}else if(typeof t==="string"){return s(e.timeago.parse(t))}else if(typeof t==="number"){return s(new Date(t))}else{return s(e.timeago.datetime(t))}};var t=e.timeago;e.extend(e.timeago,{settings:{refreshMillis:6e4,allowPast:true,allowFuture:false,localeTitle:false,cutoff:0,strings:{prefixAgo:null,prefixFromNow:null,suffixAgo:"مضت",suffixFromNow:"الآن",inPast:"قبل لحظة",seconds:"قبل ثواني",minute:"minute",minutes:"%d دقائق",hour:"hour",hours:"%d ساعة",day:"day",days:"%d أيام",month:"month",months:"%d دقائق",year:"year",years:" %d سنوات",wordSeparator:" ",numbers:[]}},inWords:function(t){function l(r,i){var s=e.isFunction(r)?r(i,t):r;var o=n.numbers&&n.numbers[i]||i;return s.replace(/%d/i,o)}if(!this.settings.allowPast&&!this.settings.allowFuture){throw"timeago allowPast and allowFuture settings can not both be set to false."}var n=this.settings.strings;var r=n.prefixAgo;var i=n.suffixAgo;if(this.settings.allowFuture){if(t<0){r=n.prefixFromNow;i=n.suffixFromNow}}if(!this.settings.allowPast&&t>=0){return this.settings.strings.inPast}var s=Math.abs(t)/1e3;var o=s/60;var u=o/60;var a=u/24;var f=a/365;var c=s<45&&l(n.seconds,Math.round(s))||s<90&&l(n.minute,1)||o<45&&l(n.minutes,Math.round(o))||o<90&&l(n.hour,1)||u<24&&l(n.hours,Math.round(u))||u<42&&l(n.day,1)||a<30&&l(n.days,Math.round(a))||a<45&&l(n.month,1)||a<365&&l(n.months,Math.round(a/30))||f<1.5&&l(n.year,1)||l(n.years,Math.round(f));var h=n.wordSeparator||"";if(n.wordSeparator===undefined){h=" "}return e.trim([r,c,i].join(h))},parse:function(t){var n=e.trim(t);n=n.replace(/\.\d+/,"");n=n.replace(/-/,"/").replace(/-/,"/");n=n.replace(/T/," ").replace(/Z/," UTC");n=n.replace(/([\+\-]\d\d)\:?(\d\d)/," $1$2");n=n.replace(/([\+\-]\d\d)$/," $100");return new Date(n)},datetime:function(n){var r=t.isTime(n)?e(n).attr("datetime"):e(n).attr("title");return t.parse(r)},isTime:function(t){return e(t).get(0).tagName.toLowerCase()==="time"}});var n={init:function(){var n=e.proxy(r,this);n();var i=t.settings;if(i.refreshMillis>0){this._timeagoInterval=setInterval(n,i.refreshMillis)}},update:function(n){var i=t.parse(n);e(this).data("timeago",{datetime:i});if(t.settings.localeTitle)e(this).attr("title",i.toLocaleString());r.apply(this)},updateFromDOM:function(){e(this).data("timeago",{datetime:t.parse(t.isTime(this)?e(this).attr("datetime"):e(this).attr("title"))});r.apply(this)},dispose:function(){if(this._timeagoInterval){window.clearInterval(this._timeagoInterval);this._timeagoInterval=null}}};e.fn.timeago=function(e,t){var r=e?n[e]:n.init;if(!r){throw new Error("Unknown function name '"+e+"' for timeago")}this.each(function(){r.call(this,t)});return this};document.createElement("abbr");document.createElement("time")});

// JQuery hover event with timeout by Taufik Nurrohman - https://plus.google.com/108949996304093815163/about
(function(c){c.fn.hoverTimeout=function(d,e,f,g){return this.each(function(){var a=null,b=c(this);b.hover(function(){clearTimeout(a);a=setTimeout(function(){e.call(b)},d)},function(){clearTimeout(a);a=setTimeout(function(){g.call(b)},f)})})}})(jQuery);

// Simple Tab JQuery Plugin by Taufik Nurrohman - https://plus.google.com/108949996304093815163/about
(function(a){a.fn.simplyTab=function(b){b=jQuery.extend({active:1,fx:null,showSpeed:400,hideSpeed:400,showEasing:null,hideEasing:null,show:function(){},hide:function(){},change:function(){}},b);return this.each(function(){var e=a(this),c=e.children("[data-tab]"),d=b.active-1;e.addClass("simplyTab").prepend('<ul class="wrap-tab"></ul>');c.addClass("content-tab").each(function(){a(this).hide();e.find(".wrap-tab").append('<li><a href="#">'+a(this).data("tab")+"</a></li>")}).eq(d).show();e.find(".wrap-tab a").on("click",function(){var f=a(this).parent().index();a(this).closest(".wrap-tab").find(".activeTab").removeClass("activeTab");a(this).addClass("activeTab");if(b.fx=="slide"){if(c.eq(f).is(":hidden")){c.slideUp(b.hideSpeed,b.hideEasing,function(){b.hide.call(e)}).eq(f).slideDown(b.showSpeed,b.showEasing,function(){b.show.call(e)})}}else{if(b.fx=="fade"){if(c.eq(f).is(":hidden")){c.hide().eq(f).fadeIn(b.showSpeed,b.showEasing,function(){b.show.call(e)})}}else{if(b.fx=="fancyslide"){if(c.eq(f).is(":hidden")){c.slideUp(b.hideSpeed,b.hideEasing,function(){b.hide.call(e)}).eq(f).delay(b.hideSpeed).slideDown(b.showSpeed,b.showEasing,function(){b.show.call(e)})}}else{if(c.eq(f).is(":hidden")){c.hide().eq(f).show()}}}}b.change.call(e);return false}).eq(d).addClass("activeTab")})}})(jQuery);

// jquery replacetext plugin https://github.com/cowboy/jquery-replacetext
(function(e){e.fn.replaceText=function(t,n,r){return this.each(function(){var i=this.firstChild,s,o,u=[];if(i){do{if(i.nodeType===3){s=i.nodeValue;o=s.replace(t,n);if(o!==s){if(!r&&/</.test(o)){e(i).before(o);u.push(i)}else{i.nodeValue=o}}}}while(i=i.nextSibling)}u.length&&e(u).remove()})}})(jQuery);

// Tabslet jQuery plugin -  http://vdw.staytuned.gr
(function($,window,undefined){$.fn.tabslet=function(options){var defaults={mouseevent:"click",attribute:"href",animation:false,autorotate:false,pauseonhover:true,delay:2000,active:1,controls:{prev:".prev",next:".next"}};var options=$.extend(defaults,options);return this.each(function(){var $this=$(this);options.mouseevent=$this.data("mouseevent")||options.mouseevent;options.attribute=$this.data("attribute")||options.attribute;options.animation=$this.data("animation")||options.animation;options.autorotate=$this.data("autorotate")||options.autorotate;options.pauseonhover=$this.data("pauseonhover")||options.pauseonhover;options.delay=$this.data("delay")||options.delay;options.active=$this.data("active")||options.active;$this.find("> div").hide();$this.find("> div").eq(options.active-1).show();$this.find("> ul li").eq(options.active-1).addClass("active");var fn=eval(function(){$(this).trigger("_before");$this.find("> ul li").removeClass("active");$(this).addClass("active");$this.find("> div").hide();var currentTab=$(this).find("a").attr(options.attribute);if(options.animation){$this.find(currentTab).animate({opacity:"show"},"slow",function(){$(this).trigger("_after")})}else{$this.find(currentTab).show();$(this).trigger("_after")}return false});var init=eval("$this.find('> ul li')."+options.mouseevent+"(fn)");init;var elements=$this.find("> ul li"),i=options.active-1;function forward(){i=++i%elements.length;options.mouseevent=="hover"?elements.eq(i).trigger("mouseover"):elements.eq(i).click();var t=setTimeout(forward,options.delay);$this.mouseover(function(){if(options.pauseonhover){clearTimeout(t)}})}if(options.autorotate){setTimeout(forward,0);if(options.pauseonhover){$this.on("mouseleave",function(){setTimeout(forward,1000)})}}function move(direction){if(direction=="forward"){i=++i%elements.length}if(direction=="backward"){i=--i%elements.length}elements.eq(i).click()}$this.find(options.controls.next).click(function(){move("forward")});$this.find(options.controls.prev).click(function(){move("backward")});$this.on("destroy",function(){$(this).removeData()})})};$(document).ready(function(){$('[data-toggle="tabslet"]').tabslet()})})(jQuery);

// Main Scripts 

$(window).ready(function() {
    jQuery("#status").fadeOut("slow");
    jQuery("#loader").delay(0).fadeOut();
});

$(document).ready(function() {
    $(".cmm-tabs").simplyTab({
        active: 1,
        fx: "fade",
        showSpeed: 400,
        hideSpeed: 400
    });
    $('.blogger-tab').append($('#comments'));
    $(".cmm-tabs.simplyTab .wrap-tab").wrap("<div class='cmm-tabs-header'/>");
    $('.cmm-tabs-header').prepend('<h3><h8>تعليقات</h8>&nbsp;المنشور<h9>s</h9></h3>')
});

$(document).each(function() {
    $("ul#sub-menu").parent("li").addClass("hasSub");
$(".nav-menu ul li").each(function() {
		$(this).hoverTimeout(0, function() {
			$(this).children("ul").slideDown()
		}, 0, function() {
			$(this).children("ul").hide()
		})
	});
});

$(document).ready(function(){
$('.header-search > .fa-search').click(function(){
		$('.navi-menu .search-form').fadeIn('', function() {});
		$('.header-search > .fa-search').toggleClass('active');
		$('.header-search > .fa-times').toggleClass('active');
	});

	$('.header-search > .fa-times').click(function(){
		$('.navi-menu .search-form').fadeOut('', function() {});
		$('.header-search > .fa-search').toggleClass('active');
		$('.header-search > .fa-times').toggleClass('active');
	});
  });

$(document).ready(function() {
$(".post-outer,.feat").each(function() {
        $(this).find(".block-image .thumb a,.primeiro .feat-thumb a").attr("style", function(e, t) {
            return t.replace("/default.jpg", "/mqdefault.jpg")
        }).attr("style", function(e, t) {
            return t.replace("s72-c", "s640")
        })
    });
  });
$(function(){
$('.PopularPosts ul li:odd').addClass('odd');
$('.post-outer .post:odd').addClass('odd');
});
$('.PopularPosts ul li img').each(function() {
        $(this).attr('src', function(i, src) {
            return src.replace('/default.jpg', '/mqdefault.jpg')
        }).attr('src', function(i, src) {
            return src.replace('s72-c', 's600')
        })
    });
$(document).ready(function() {
    
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

$('a').each(function() {
        var a = $(this).attr('href'),
            e = $(this);
        if (a !== undefined) {
            if (a.indexOf('/search/label') != -1) {
                if (a.indexOf('max-results') != -1) {
                    var t = getParameterByName('max-results', a),
                        n = a.replace('max-results=' + t, 'max-results=' + perPage);
                    e.attr('href', n)
                } else {
                    if (a.indexOf('?') == -1) {
                        e.attr('href', a + "?&max-results=" + perPage)
                    } else {
                        e.attr('href', a + "&max-results=" + perPage)
                    }
                }
            }
        }
    })
});
$(document).each(function() {
    var n = $("#sidetabs #tabside1 .widget h2").text();
    $(".menu-tab .item-1 a").text(n);
    var u = $("#sidetabs #tabside2 .widget h2").text();
    $(".menu-tab .item-2 a").text(u);
    var u = $("#sidetabs #tabside3 .widget h2").text();
    $(".menu-tab .item-3 a").text(u);
    $("#tabside1 .widget h2,#tabside2 .widget h2,#tabside3 .widget h2,#tabside1 .widget-title,#tabside2 .widget-title,#tabside3 .widget-title").remove();
    $(this).find(".menu-tab li").addClass("hide-tab");
    $(".sidetabs").tabslet({
        mouseevent: "click",
        attribute: "href",
        animation: true
    });
    if (0 === $(".sidetabs .widget").length) $(".sidetabs").remove()
});
 $("abbr.timeago").timeago();
$(".PopularPosts .item-thumbnail a").prepend('<span class="img-overlay"/>');
$('.ready-widget .HTML .widget-content span.recentcomments').each(function() {
    var b = $(this).attr("data-no");
    $.ajax({
        url: "/feeds/comments/default?alt=json-in-script&max-results=" + b,
        type: 'get',
        dataType: "jsonp",
        success: function(e) {
            var u = "";
            var h = '<ul class="cmm-widget">';
            for (var i = 0; i < e.feed.entry.length; i++) {
                if (i == e.feed.entry.length) break;
                for (var j = 0; j < e.feed.entry[i].link.length; j++) {
                    if (e.feed.entry[i].link[j].rel == 'alternate') {
                        u = e.feed.entry[i].link[j].href;
                        break
                    }
                }
                if ("content" in e.feed.entry[i]) {
                    var c = e.feed.entry[i].content.$t
                } else if ("summary" in b_rc) {
                    var c = e.feed.entry[i].summary.$t
                } else var c = "";
                var re = /<\S[^>]*>/g;
                c = c.replace(re, "");
                if (c.length > 70) {
                    c = '' + c.substring(0, 50) + '...'
                }
                var y = e.feed.entry[i].author[0].name.$t;
                var yk = e.feed.entry[i].author[0].gd$image.src;
                if (yk.match('http://img1.blogblog.com/img/blank.gif')) {
                    var k = 'http://img1.blogblog.com/img/anon36.png'
                } else {
                    if (yk.match('http://img2.blogblog.com/img/b16-rounded.gif')) {
                        var k = 'http://img1.blogblog.com/img/anon36.png'
                    } else {
                        var k = yk
                    }
                };
                h += '<li><div class="cmm-avatar"><img class="cmm-img" src="' + k + '"/></div><a href="' + u + '">' + y + '</a><span>"' + c + '"</span></li>'
            }
            h += '</ul><div class="clear"/>';
            $('.ready-widget .HTML .widget-content span.recentcomments').each(function() {
                var text = $(this).attr("data-no");
                if (text == b) {
                    $(this).parent().html(h)
                }
            })
        }
    })
});
$('.ready-widget .HTML .widget-content span.recentposts').each(function() {
    var b = $(this).attr("data-no");
    $.ajax({
        url: "/feeds/posts/default?alt=json-in-script&max-results=" + b,
        type: 'get',
        dataType: "jsonp",
        success: function(e) {
            var u = "";
            var h = '<ul class="custom-widget">';
            for (var i = 0; i < e.feed.entry.length; i++) {
                for (var j = 0; j < e.feed.entry[i].link.length; j++) {
                    if (e.feed.entry[i].link[j].rel == "alternate") {
                        u = e.feed.entry[i].link[j].href;
                        break
                    }
                }
                var g = e.feed.entry[i].title.$t;
                var s = e.feed.entry[i].category[0].term;
                var y = e.feed.entry[i].author[0].name.$t;
                var d = e.feed.entry[i].published.$t,
                    t = d.substring(0, 4),
                    w = d.substring(5, 7),
                    f = d.substring(8, 10),
                    r = month_format[parseInt(w, 10)] + ' ' + f + ', ' + t;
                var c = e.feed.entry[i].content.$t;
                var $c = $('<div>').html(c);
                if (c.indexOf("//www.youtube.com/embed/") > -1) {
                    var p = e.feed.entry[i].media$thumbnail.url.replace('/default.jpg', '/mqdefault.jpg');
                    var k = p
                } else if (c.indexOf("<img") > -1) {
                    var q = $c.find('img:first').attr('src').replace('s72-c', 's600');
                    var k = q
                } else {
                    var k = no_image
                }
                h += '<li><a class="rcthumb" href="' + u + '" style="background:url(' + k + ') no-repeat center center;background-size: cover"><span class="img-overlay"/></a><div class="post-panel"><h3 class="rcp-title"><a href="' + u + '">' + g + '</a></h3><span class="recent-author">' + y + '</span><span class="recent-date">' + r + '</span></div></li>'
            }
            h += '</ul>';
            $('.ready-widget .HTML .widget-content span.recentposts').each(function() {
                var text = $(this).attr("data-no");
                if (text == b) {
                    $(this).parent().html(h)
                }
            })
        }
    })
});
$('.ready-widget .HTML .widget-content span.labelpost').each(function() {
    var v = $(this).attr("data-label"),
        b = $(this).attr("data-no");
    $.ajax({
        url: "/feeds/posts/default/-/" + v + "?alt=json-in-script&max-results=" + b,
        type: 'get',
        dataType: "jsonp",
        success: function(e) {
            var u = "";
            var h = '<ul class="custom-widget">';
            for (var i = 0; i < e.feed.entry.length; i++) {
                for (var j = 0; j < e.feed.entry[i].link.length; j++) {
                    if (e.feed.entry[i].link[j].rel == "alternate") {
                        u = e.feed.entry[i].link[j].href;
                        break
                    }
                }
                var g = e.feed.entry[i].title.$t;
                var s = e.feed.entry[i].category[0].term;
                var y = e.feed.entry[i].author[0].name.$t;
                var d = e.feed.entry[i].published.$t,
                    t = d.substring(0, 4),
                    w = d.substring(5, 7),
                    f = d.substring(8, 10),
                    r = month_format[parseInt(w, 10)] + ' ' + f + ', ' + t;
                var c = e.feed.entry[i].content.$t;
                var $c = $('<div>').html(c);
                if (c.indexOf("//www.youtube.com/embed/") > -1) {
                    var p = e.feed.entry[i].media$thumbnail.url.replace('/default.jpg', '/mqdefault.jpg');
                    var k = p
                } else if (c.indexOf("<img") > -1) {
                    var q = $c.find('img:first').attr('src').replace('s72-c', 's600');
                    var k = q
                } else {
                    var k = no_image
                }
                h += '<li><a class="rcthumb" href="' + u + '" style="background:url(' + k + ') no-repeat center center;background-size: cover"><span class="img-overlay"/></a><div class="post-panel"><h3 class="rcp-title"><a href="' + u + '">' + g + '</a></h3><span class="recent-author">' + y + '</span><span class="recent-date">' + r + '</span></div></li>'
            }
            h += '</ul>';
            $(".ready-widget .HTML .widget-content span.labelpost").each(function() {
                var text = $(this).attr("data-label");
                if (text == v) {
                    $(this).parent().html(h)
                }
            })
        }
    })
});

/* af block 25 */
(function () {
  'use strict';
  var box=document.getElementById('related-posts');
  if(!box)return;
  var fallback=box.textContent.trim();box.textContent='';box.hidden=true;
  var labels=[];
  var scope=box.closest('.post-outer')||document;
  scope.querySelectorAll('.post-labels a[rel="tag"]').forEach(function(a){var t=a.textContent.trim();if(t&&labels.indexOf(t)<0)labels.push(t);});
  if(fallback&&labels.indexOf(fallback)<0)labels.push(fallback);
  if(!labels.length)return;
  var current=new URL((document.querySelector('link[rel="canonical"]')||{}).href||location.href);
  var seen=new Set([current.pathname,location.pathname]);
  var list=document.createElement('ul');list.className='asmaa-related-links';
  var heading=document.createElement('h3');heading.textContent='اقرأ أيضًا';
  function render(){if(!list.children.length)return;if(!box.contains(list))box.append(heading,list);box.hidden=false;}
  function take(data){((data.feed||{}).entry||[]).some(function(post){
    if(list.children.length>=3)return true;
    var link=(post.link||[]).find(function(l){return l.rel==='alternate';});
    if(!link)return false;
    var url;try{url=new URL(link.href,location.origin);}catch(e){return false;}
    if(url.origin!==current.origin||seen.has(url.pathname)||!post.title||!post.title.$t)return false;
    seen.add(url.pathname);var li=document.createElement('li');var a=document.createElement('a');
    a.href=url.href;a.textContent=post.title.$t;li.appendChild(a);list.appendChild(li);return false;
  });render();}
  function next(index){
    if(list.children.length>=3||index>=labels.length)return;
    var ctl=window.AbortController?new AbortController():null;
    var timer=ctl?setTimeout(function(){ctl.abort();},6000):0;
    fetch('/feeds/posts/default/-/'+encodeURIComponent(labels[index])+'?alt=json&max-results=12',ctl?{signal:ctl.signal}:{})
      .then(function(r){if(!r.ok)throw new Error('feed');return r.json();})
      .then(take).catch(function(){})
      .then(function(){if(timer)clearTimeout(timer);next(index+1);});
  }
  next(0);
})();

/* af block 26 */
// jQuery OwlCarousel v1.31 - http://www.owlgraphic.com/owlcarousel
"function"!==typeof Object.create&&(Object.create=function(f){function g(){}g.prototype=f;return new g});
(function(f,g,k){var l={init:function(a,b){this.$elem=f(b);this.options=f.extend({},f.fn.owlCarousel.options,this.$elem.data(),a);this.userOptions=a;this.loadContent()},loadContent:function(){function a(a){var d,e="";if("function"===typeof b.options.jsonSuccess)b.options.jsonSuccess.apply(this,[a]);else{for(d in a.owl)a.owl.hasOwnProperty(d)&&(e+=a.owl[d].item);b.$elem.html(e)}b.logIn()}var b=this,e;"function"===typeof b.options.beforeInit&&b.options.beforeInit.apply(this,[b.$elem]);"string"===typeof b.options.jsonPath?
(e=b.options.jsonPath,f.getJSON(e,a)):b.logIn()},logIn:function(){this.$elem.data("owl-originalStyles",this.$elem.attr("style"));this.$elem.data("owl-originalClasses",this.$elem.attr("class"));this.$elem.css({opacity:0});this.orignalItems=this.options.items;this.checkBrowser();this.wrapperWidth=0;this.checkVisible=null;this.setVars()},setVars:function(){if(0===this.$elem.children().length)return!1;this.baseClass();this.eventTypes();this.$userItems=this.$elem.children();this.itemsAmount=this.$userItems.length;
this.wrapItems();this.$owlItems=this.$elem.find(".owl-item");this.$owlWrapper=this.$elem.find(".owl-wrapper");this.playDirection="next";this.prevItem=0;this.prevArr=[0];this.currentItem=0;this.customEvents();this.onStartup()},onStartup:function(){this.updateItems();this.calculateAll();this.buildControls();this.updateControls();this.response();this.moveEvents();this.stopOnHover();this.owlStatus();!1!==this.options.transitionStyle&&this.transitionTypes(this.options.transitionStyle);!0===this.options.autoPlay&&
(this.options.autoPlay=5E3);this.play();this.$elem.find(".owl-wrapper").css("display","block");this.$elem.is(":visible")?this.$elem.css("opacity",1):this.watchVisibility();this.onstartup=!1;this.eachMoveUpdate();"function"===typeof this.options.afterInit&&this.options.afterInit.apply(this,[this.$elem])},eachMoveUpdate:function(){!0===this.options.lazyLoad&&this.lazyLoad();!0===this.options.autoHeight&&this.autoHeight();this.onVisibleItems();"function"===typeof this.options.afterAction&&this.options.afterAction.apply(this,
[this.$elem])},updateVars:function(){"function"===typeof this.options.beforeUpdate&&this.options.beforeUpdate.apply(this,[this.$elem]);this.watchVisibility();this.updateItems();this.calculateAll();this.updatePosition();this.updateControls();this.eachMoveUpdate();"function"===typeof this.options.afterUpdate&&this.options.afterUpdate.apply(this,[this.$elem])},reload:function(){var a=this;g.setTimeout(function(){a.updateVars()},0)},watchVisibility:function(){var a=this;if(!1===a.$elem.is(":visible"))a.$elem.css({opacity:0}),
g.clearInterval(a.autoPlayInterval),g.clearInterval(a.checkVisible);else return!1;a.checkVisible=g.setInterval(function(){a.$elem.is(":visible")&&(a.reload(),a.$elem.animate({opacity:1},200),g.clearInterval(a.checkVisible))},500)},wrapItems:function(){this.$userItems.wrapAll('<div class="owl-wrapper">').wrap('<div class="owl-item"></div>');this.$elem.find(".owl-wrapper").wrap('<div class="owl-wrapper-outer">');this.wrapperOuter=this.$elem.find(".owl-wrapper-outer");this.$elem.css("display","block")},
baseClass:function(){var a=this.$elem.hasClass(this.options.baseClass),b=this.$elem.hasClass(this.options.theme);a||this.$elem.addClass(this.options.baseClass);b||this.$elem.addClass(this.options.theme)},updateItems:function(){var a,b;if(!1===this.options.responsive)return!1;if(!0===this.options.singleItem)return this.options.items=this.orignalItems=1,this.options.itemsCustom=!1,this.options.itemsDesktop=!1,this.options.itemsDesktopSmall=!1,this.options.itemsTablet=!1,this.options.itemsTabletSmall=
!1,this.options.itemsMobile=!1;a=f(this.options.responsiveBaseWidth).width();a>(this.options.itemsDesktop[0]||this.orignalItems)&&(this.options.items=this.orignalItems);if(!1!==this.options.itemsCustom)for(this.options.itemsCustom.sort(function(a,b){return a[0]-b[0]}),b=0;b<this.options.itemsCustom.length;b+=1)this.options.itemsCustom[b][0]<=a&&(this.options.items=this.options.itemsCustom[b][1]);else a<=this.options.itemsDesktop[0]&&!1!==this.options.itemsDesktop&&(this.options.items=this.options.itemsDesktop[1]),
a<=this.options.itemsDesktopSmall[0]&&!1!==this.options.itemsDesktopSmall&&(this.options.items=this.options.itemsDesktopSmall[1]),a<=this.options.itemsTablet[0]&&!1!==this.options.itemsTablet&&(this.options.items=this.options.itemsTablet[1]),a<=this.options.itemsTabletSmall[0]&&!1!==this.options.itemsTabletSmall&&(this.options.items=this.options.itemsTabletSmall[1]),a<=this.options.itemsMobile[0]&&!1!==this.options.itemsMobile&&(this.options.items=this.options.itemsMobile[1]);this.options.items>this.itemsAmount&&
!0===this.options.itemsScaleUp&&(this.options.items=this.itemsAmount)},response:function(){var a=this,b,e;if(!0!==a.options.responsive)return!1;e=f(g).width();a.resizer=function(){f(g).width()!==e&&(!1!==a.options.autoPlay&&g.clearInterval(a.autoPlayInterval),g.clearTimeout(b),b=g.setTimeout(function(){e=f(g).width();a.updateVars()},a.options.responsiveRefreshRate))};f(g).resize(a.resizer)},updatePosition:function(){this.jumpTo(this.currentItem);!1!==this.options.autoPlay&&this.checkAp()},appendItemsSizes:function(){var a=
this,b=0,e=a.itemsAmount-a.options.items;a.$owlItems.each(function(c){var d=f(this);d.css({width:a.itemWidth}).data("owl-item",Number(c));if(0===c%a.options.items||c===e)c>e||(b+=1);d.data("owl-roundPages",b)})},appendWrapperSizes:function(){this.$owlWrapper.css({width:this.$owlItems.length*this.itemWidth*2,left:0});this.appendItemsSizes()},calculateAll:function(){this.calculateWidth();this.appendWrapperSizes();this.loops();this.max()},calculateWidth:function(){this.itemWidth=Math.round(this.$elem.width()/
this.options.items)},max:function(){var a=-1*(this.itemsAmount*this.itemWidth-this.options.items*this.itemWidth);this.options.items>this.itemsAmount?this.maximumPixels=a=this.maximumItem=0:(this.maximumItem=this.itemsAmount-this.options.items,this.maximumPixels=a);return a},min:function(){return 0},loops:function(){var a=0,b=0,e,c;this.positionsInArray=[0];this.pagesInArray=[];for(e=0;e<this.itemsAmount;e+=1)b+=this.itemWidth,this.positionsInArray.push(-b),!0===this.options.scrollPerPage&&(c=f(this.$owlItems[e]),
c=c.data("owl-roundPages"),c!==a&&(this.pagesInArray[a]=this.positionsInArray[e],a=c))},buildControls:function(){if(!0===this.options.navigation||!0===this.options.pagination)this.owlControls=f('<div class="owl-controls"/>').toggleClass("clickable",!this.browser.isTouch).appendTo(this.$elem);!0===this.options.pagination&&this.buildPagination();!0===this.options.navigation&&this.buildButtons()},buildButtons:function(){var a=this,b=f('<div class="owl-buttons"/>');a.owlControls.append(b);a.buttonPrev=
f("<div/>",{"class":"owl-prev",html:a.options.navigationText[0]||""});a.buttonNext=f("<div/>",{"class":"owl-next",html:a.options.navigationText[1]||""});b.append(a.buttonPrev).append(a.buttonNext);b.on("touchstart.owlControls mousedown.owlControls",'div[class^="owl"]',function(a){a.preventDefault()});b.on("touchend.owlControls mouseup.owlControls",'div[class^="owl"]',function(b){b.preventDefault();f(this).hasClass("owl-next")?a.next():a.prev()})},buildPagination:function(){var a=this;a.paginationWrapper=
f('<div class="owl-pagination"/>');a.owlControls.append(a.paginationWrapper);a.paginationWrapper.on("touchend.owlControls mouseup.owlControls",".owl-page",function(b){b.preventDefault();Number(f(this).data("owl-page"))!==a.currentItem&&a.goTo(Number(f(this).data("owl-page")),!0)})},updatePagination:function(){var a,b,e,c,d,g;if(!1===this.options.pagination)return!1;this.paginationWrapper.html("");a=0;b=this.itemsAmount-this.itemsAmount%this.options.items;for(c=0;c<this.itemsAmount;c+=1)0===c%this.options.items&&
(a+=1,b===c&&(e=this.itemsAmount-this.options.items),d=f("<div/>",{"class":"owl-page"}),g=f("<span></span>",{text:!0===this.options.paginationNumbers?a:"","class":!0===this.options.paginationNumbers?"owl-numbers":""}),d.append(g),d.data("owl-page",b===c?e:c),d.data("owl-roundPages",a),this.paginationWrapper.append(d));this.checkPagination()},checkPagination:function(){var a=this;if(!1===a.options.pagination)return!1;a.paginationWrapper.find(".owl-page").each(function(){f(this).data("owl-roundPages")===
f(a.$owlItems[a.currentItem]).data("owl-roundPages")&&(a.paginationWrapper.find(".owl-page").removeClass("active"),f(this).addClass("active"))})},checkNavigation:function(){if(!1===this.options.navigation)return!1;!1===this.options.rewindNav&&(0===this.currentItem&&0===this.maximumItem?(this.buttonPrev.addClass("disabled"),this.buttonNext.addClass("disabled")):0===this.currentItem&&0!==this.maximumItem?(this.buttonPrev.addClass("disabled"),this.buttonNext.removeClass("disabled")):this.currentItem===
this.maximumItem?(this.buttonPrev.removeClass("disabled"),this.buttonNext.addClass("disabled")):0!==this.currentItem&&this.currentItem!==this.maximumItem&&(this.buttonPrev.removeClass("disabled"),this.buttonNext.removeClass("disabled")))},updateControls:function(){this.updatePagination();this.checkNavigation();this.owlControls&&(this.options.items>=this.itemsAmount?this.owlControls.hide():this.owlControls.show())},destroyControls:function(){this.owlControls&&this.owlControls.remove()},next:function(a){if(this.isTransition)return!1;
this.currentItem+=!0===this.options.scrollPerPage?this.options.items:1;if(this.currentItem>this.maximumItem+(!0===this.options.scrollPerPage?this.options.items-1:0))if(!0===this.options.rewindNav)this.currentItem=0,a="rewind";else return this.currentItem=this.maximumItem,!1;this.goTo(this.currentItem,a)},prev:function(a){if(this.isTransition)return!1;this.currentItem=!0===this.options.scrollPerPage&&0<this.currentItem&&this.currentItem<this.options.items?0:this.currentItem-(!0===this.options.scrollPerPage?
this.options.items:1);if(0>this.currentItem)if(!0===this.options.rewindNav)this.currentItem=this.maximumItem,a="rewind";else return this.currentItem=0,!1;this.goTo(this.currentItem,a)},goTo:function(a,b,e){var c=this;if(c.isTransition)return!1;"function"===typeof c.options.beforeMove&&c.options.beforeMove.apply(this,[c.$elem]);a>=c.maximumItem?a=c.maximumItem:0>=a&&(a=0);c.currentItem=c.owl.currentItem=a;if(!1!==c.options.transitionStyle&&"drag"!==e&&1===c.options.items&&!0===c.browser.support3d)return c.swapSpeed(0),
!0===c.browser.support3d?c.transition3d(c.positionsInArray[a]):c.css2slide(c.positionsInArray[a],1),c.afterGo(),c.singleItemTransition(),!1;a=c.positionsInArray[a];!0===c.browser.support3d?(c.isCss3Finish=!1,!0===b?(c.swapSpeed("paginationSpeed"),g.setTimeout(function(){c.isCss3Finish=!0},c.options.paginationSpeed)):"rewind"===b?(c.swapSpeed(c.options.rewindSpeed),g.setTimeout(function(){c.isCss3Finish=!0},c.options.rewindSpeed)):(c.swapSpeed("slideSpeed"),g.setTimeout(function(){c.isCss3Finish=!0},
c.options.slideSpeed)),c.transition3d(a)):!0===b?c.css2slide(a,c.options.paginationSpeed):"rewind"===b?c.css2slide(a,c.options.rewindSpeed):c.css2slide(a,c.options.slideSpeed);c.afterGo()},jumpTo:function(a){"function"===typeof this.options.beforeMove&&this.options.beforeMove.apply(this,[this.$elem]);a>=this.maximumItem||-1===a?a=this.maximumItem:0>=a&&(a=0);this.swapSpeed(0);!0===this.browser.support3d?this.transition3d(this.positionsInArray[a]):this.css2slide(this.positionsInArray[a],1);this.currentItem=
this.owl.currentItem=a;this.afterGo()},afterGo:function(){this.prevArr.push(this.currentItem);this.prevItem=this.owl.prevItem=this.prevArr[this.prevArr.length-2];this.prevArr.shift(0);this.prevItem!==this.currentItem&&(this.checkPagination(),this.checkNavigation(),this.eachMoveUpdate(),!1!==this.options.autoPlay&&this.checkAp());"function"===typeof this.options.afterMove&&this.prevItem!==this.currentItem&&this.options.afterMove.apply(this,[this.$elem])},stop:function(){this.apStatus="stop";g.clearInterval(this.autoPlayInterval)},
checkAp:function(){"stop"!==this.apStatus&&this.play()},play:function(){var a=this;a.apStatus="play";if(!1===a.options.autoPlay)return!1;g.clearInterval(a.autoPlayInterval);a.autoPlayInterval=g.setInterval(function(){a.next(!0)},a.options.autoPlay)},swapSpeed:function(a){"slideSpeed"===a?this.$owlWrapper.css(this.addCssSpeed(this.options.slideSpeed)):"paginationSpeed"===a?this.$owlWrapper.css(this.addCssSpeed(this.options.paginationSpeed)):"string"!==typeof a&&this.$owlWrapper.css(this.addCssSpeed(a))},
addCssSpeed:function(a){return{"-webkit-transition":"all "+a+"ms ease","-moz-transition":"all "+a+"ms ease","-o-transition":"all "+a+"ms ease",transition:"all "+a+"ms ease"}},removeTransition:function(){return{"-webkit-transition":"","-moz-transition":"","-o-transition":"",transition:""}},doTranslate:function(a){return{"-webkit-transform":"translate3d("+a+"px, 0px, 0px)","-moz-transform":"translate3d("+a+"px, 0px, 0px)","-o-transform":"translate3d("+a+"px, 0px, 0px)","-ms-transform":"translate3d("+
a+"px, 0px, 0px)",transform:"translate3d("+a+"px, 0px,0px)"}},transition3d:function(a){this.$owlWrapper.css(this.doTranslate(a))},css2move:function(a){this.$owlWrapper.css({left:a})},css2slide:function(a,b){var e=this;e.isCssFinish=!1;e.$owlWrapper.stop(!0,!0).animate({left:a},{duration:b||e.options.slideSpeed,complete:function(){e.isCssFinish=!0}})},checkBrowser:function(){var a=k.createElement("div");a.style.cssText="  -moz-transform:translate3d(0px, 0px, 0px); -ms-transform:translate3d(0px, 0px, 0px); -o-transform:translate3d(0px, 0px, 0px); -webkit-transform:translate3d(0px, 0px, 0px); transform:translate3d(0px, 0px, 0px)";
a=a.style.cssText.match(/translate3d\(0px, 0px, 0px\)/g);this.browser={support3d:null!==a&&1===a.length,isTouch:"ontouchstart"in g||g.navigator.msMaxTouchPoints}},moveEvents:function(){if(!1!==this.options.mouseDrag||!1!==this.options.touchDrag)this.gestures(),this.disabledEvents()},eventTypes:function(){var a=["s","e","x"];this.ev_types={};!0===this.options.mouseDrag&&!0===this.options.touchDrag?a=["touchstart.owl mousedown.owl","touchmove.owl mousemove.owl","touchend.owl touchcancel.owl mouseup.owl"]:
!1===this.options.mouseDrag&&!0===this.options.touchDrag?a=["touchstart.owl","touchmove.owl","touchend.owl touchcancel.owl"]:!0===this.options.mouseDrag&&!1===this.options.touchDrag&&(a=["mousedown.owl","mousemove.owl","mouseup.owl"]);this.ev_types.start=a[0];this.ev_types.move=a[1];this.ev_types.end=a[2]},disabledEvents:function(){this.$elem.on("dragstart.owl",function(a){a.preventDefault()});this.$elem.on("mousedown.disableTextSelect",function(a){return f(a.target).is("input, textarea, select, option")})},
gestures:function(){function a(a){if(void 0!==a.touches)return{x:a.touches[0].pageX,y:a.touches[0].pageY};if(void 0===a.touches){if(void 0!==a.pageX)return{x:a.pageX,y:a.pageY};if(void 0===a.pageX)return{x:a.clientX,y:a.clientY}}}function b(a){"on"===a?(f(k).on(d.ev_types.move,e),f(k).on(d.ev_types.end,c)):"off"===a&&(f(k).off(d.ev_types.move),f(k).off(d.ev_types.end))}function e(b){b=b.originalEvent||b||g.event;d.newPosX=a(b).x-h.offsetX;d.newPosY=a(b).y-h.offsetY;d.newRelativeX=d.newPosX-h.relativePos;
"function"===typeof d.options.startDragging&&!0!==h.dragging&&0!==d.newRelativeX&&(h.dragging=!0,d.options.startDragging.apply(d,[d.$elem]));(8<d.newRelativeX||-8>d.newRelativeX)&&!0===d.browser.isTouch&&(void 0!==b.preventDefault?b.preventDefault():b.returnValue=!1,h.sliding=!0);(10<d.newPosY||-10>d.newPosY)&&!1===h.sliding&&f(k).off("touchmove.owl");d.newPosX=Math.max(Math.min(d.newPosX,d.newRelativeX/5),d.maximumPixels+d.newRelativeX/5);!0===d.browser.support3d?d.transition3d(d.newPosX):d.css2move(d.newPosX)}
function c(a){a=a.originalEvent||a||g.event;var c;a.target=a.target||a.srcElement;h.dragging=!1;!0!==d.browser.isTouch&&d.$owlWrapper.removeClass("grabbing");d.dragDirection=0>d.newRelativeX?d.owl.dragDirection="left":d.owl.dragDirection="right";0!==d.newRelativeX&&(c=d.getNewPosition(),d.goTo(c,!1,"drag"),h.targetElement===a.target&&!0!==d.browser.isTouch&&(f(a.target).on("click.disable",function(a){a.stopImmediatePropagation();a.stopPropagation();a.preventDefault();f(a.target).off("click.disable")}),
a=f._data(a.target,"events").click,c=a.pop(),a.splice(0,0,c)));b("off")}var d=this,h={offsetX:0,offsetY:0,baseElWidth:0,relativePos:0,position:null,minSwipe:null,maxSwipe:null,sliding:null,dargging:null,targetElement:null};d.isCssFinish=!0;d.$elem.on(d.ev_types.start,".owl-wrapper",function(c){c=c.originalEvent||c||g.event;var e;if(3===c.which)return!1;if(!(d.itemsAmount<=d.options.items)){if(!1===d.isCssFinish&&!d.options.dragBeforeAnimFinish||!1===d.isCss3Finish&&!d.options.dragBeforeAnimFinish)return!1;
!1!==d.options.autoPlay&&g.clearInterval(d.autoPlayInterval);!0===d.browser.isTouch||d.$owlWrapper.hasClass("grabbing")||d.$owlWrapper.addClass("grabbing");d.newPosX=0;d.newRelativeX=0;f(this).css(d.removeTransition());e=f(this).position();h.relativePos=e.left;h.offsetX=a(c).x-e.left;h.offsetY=a(c).y-e.top;b("on");h.sliding=!1;h.targetElement=c.target||c.srcElement}})},getNewPosition:function(){var a=this.closestItem();a>this.maximumItem?a=this.currentItem=this.maximumItem:0<=this.newPosX&&(this.currentItem=
a=0);return a},closestItem:function(){var a=this,b=!0===a.options.scrollPerPage?a.pagesInArray:a.positionsInArray,e=a.newPosX,c=null;f.each(b,function(d,g){e-a.itemWidth/20>b[d+1]&&e-a.itemWidth/20<g&&"left"===a.moveDirection()?(c=g,a.currentItem=!0===a.options.scrollPerPage?f.inArray(c,a.positionsInArray):d):e+a.itemWidth/20<g&&e+a.itemWidth/20>(b[d+1]||b[d]-a.itemWidth)&&"right"===a.moveDirection()&&(!0===a.options.scrollPerPage?(c=b[d+1]||b[b.length-1],a.currentItem=f.inArray(c,a.positionsInArray)):
(c=b[d+1],a.currentItem=d+1))});return a.currentItem},moveDirection:function(){var a;0>this.newRelativeX?(a="right",this.playDirection="next"):(a="left",this.playDirection="prev");return a},customEvents:function(){var a=this;a.$elem.on("owl.next",function(){a.next()});a.$elem.on("owl.prev",function(){a.prev()});a.$elem.on("owl.play",function(b,e){a.options.autoPlay=e;a.play();a.hoverStatus="play"});a.$elem.on("owl.stop",function(){a.stop();a.hoverStatus="stop"});a.$elem.on("owl.goTo",function(b,e){a.goTo(e)});
a.$elem.on("owl.jumpTo",function(b,e){a.jumpTo(e)})},stopOnHover:function(){var a=this;!0===a.options.stopOnHover&&!0!==a.browser.isTouch&&!1!==a.options.autoPlay&&(a.$elem.on("mouseover",function(){a.stop()}),a.$elem.on("mouseout",function(){"stop"!==a.hoverStatus&&a.play()}))},lazyLoad:function(){var a,b,e,c,d;if(!1===this.options.lazyLoad)return!1;for(a=0;a<this.itemsAmount;a+=1)b=f(this.$owlItems[a]),"loaded"!==b.data("owl-loaded")&&(e=b.data("owl-item"),c=b.find(".lazyOwl"),"string"!==typeof c.data("src")?
b.data("owl-loaded","loaded"):(void 0===b.data("owl-loaded")&&(c.hide(),b.addClass("loading").data("owl-loaded","checked")),(d=!0===this.options.lazyFollow?e>=this.currentItem:!0)&&e<this.currentItem+this.options.items&&c.length&&this.lazyPreload(b,c)))},lazyPreload:function(a,b){function e(){a.data("owl-loaded","loaded").removeClass("loading");b.removeAttr("data-src");"fade"===d.options.lazyEffect?b.fadeIn(400):b.show();"function"===typeof d.options.afterLazyLoad&&d.options.afterLazyLoad.apply(this,
[d.$elem])}function c(){f+=1;d.completeImg(b.get(0))||!0===k?e():100>=f?g.setTimeout(c,100):e()}var d=this,f=0,k;"DIV"===b.prop("tagName")?(b.css("background-image","url("+b.data("src")+")"),k=!0):b[0].src=b.data("src");c()},autoHeight:function(){function a(){var a=f(e.$owlItems[e.currentItem]).height();e.wrapperOuter.css("height",a+"px");e.wrapperOuter.hasClass("autoHeight")||g.setTimeout(function(){e.wrapperOuter.addClass("autoHeight")},0)}function b(){d+=1;e.completeImg(c.get(0))?a():100>=d?g.setTimeout(b,
100):e.wrapperOuter.css("height","")}var e=this,c=f(e.$owlItems[e.currentItem]).find("img"),d;void 0!==c.get(0)?(d=0,b()):a()},completeImg:function(a){return!a.complete||"undefined"!==typeof a.naturalWidth&&0===a.naturalWidth?!1:!0},onVisibleItems:function(){var a;!0===this.options.addClassActive&&this.$owlItems.removeClass("active");this.visibleItems=[];for(a=this.currentItem;a<this.currentItem+this.options.items;a+=1)this.visibleItems.push(a),!0===this.options.addClassActive&&f(this.$owlItems[a]).addClass("active");
this.owl.visibleItems=this.visibleItems},transitionTypes:function(a){this.outClass="owl-"+a+"-out";this.inClass="owl-"+a+"-in"},singleItemTransition:function(){var a=this,b=a.outClass,e=a.inClass,c=a.$owlItems.eq(a.currentItem),d=a.$owlItems.eq(a.prevItem),f=Math.abs(a.positionsInArray[a.currentItem])+a.positionsInArray[a.prevItem],g=Math.abs(a.positionsInArray[a.currentItem])+a.itemWidth/2;a.isTransition=!0;a.$owlWrapper.addClass("owl-origin").css({"-webkit-transform-origin":g+"px","-moz-perspective-origin":g+
"px","perspective-origin":g+"px"});d.css({position:"relative",left:f+"px"}).addClass(b).on("webkitAnimationEnd oAnimationEnd MSAnimationEnd animationend",function(){a.endPrev=!0;d.off("webkitAnimationEnd oAnimationEnd MSAnimationEnd animationend");a.clearTransStyle(d,b)});c.addClass(e).on("webkitAnimationEnd oAnimationEnd MSAnimationEnd animationend",function(){a.endCurrent=!0;c.off("webkitAnimationEnd oAnimationEnd MSAnimationEnd animationend");a.clearTransStyle(c,e)})},clearTransStyle:function(a,
b){a.css({position:"",left:""}).removeClass(b);this.endPrev&&this.endCurrent&&(this.$owlWrapper.removeClass("owl-origin"),this.isTransition=this.endCurrent=this.endPrev=!1)},owlStatus:function(){this.owl={userOptions:this.userOptions,baseElement:this.$elem,userItems:this.$userItems,owlItems:this.$owlItems,currentItem:this.currentItem,prevItem:this.prevItem,visibleItems:this.visibleItems,isTouch:this.browser.isTouch,browser:this.browser,dragDirection:this.dragDirection}},clearEvents:function(){this.$elem.off(".owl owl mousedown.disableTextSelect");
f(k).off(".owl owl");f(g).off("resize",this.resizer)},unWrap:function(){0!==this.$elem.children().length&&(this.$owlWrapper.unwrap(),this.$userItems.unwrap().unwrap(),this.owlControls&&this.owlControls.remove());this.clearEvents();this.$elem.attr("style",this.$elem.data("owl-originalStyles")||"").attr("class",this.$elem.data("owl-originalClasses"))},destroy:function(){this.stop();g.clearInterval(this.checkVisible);this.unWrap();this.$elem.removeData()},reinit:function(a){a=f.extend({},this.userOptions,
a);this.unWrap();this.init(a,this.$elem)},addItem:function(a,b){var e;if(!a)return!1;if(0===this.$elem.children().length)return this.$elem.append(a),this.setVars(),!1;this.unWrap();e=void 0===b||-1===b?-1:b;e>=this.$userItems.length||-1===e?this.$userItems.eq(-1).after(a):this.$userItems.eq(e).before(a);this.setVars()},removeItem:function(a){if(0===this.$elem.children().length)return!1;a=void 0===a||-1===a?-1:a;this.unWrap();this.$userItems.eq(a).remove();this.setVars()}};f.fn.owlCarousel=function(a){return this.each(function(){if(!0===
f(this).data("owl-init"))return!1;f(this).data("owl-init",!0);var b=Object.create(l);b.init(a,this);f.data(this,"owlCarousel",b)})};f.fn.owlCarousel.options={items:5,itemsCustom:!1,itemsDesktop:[1199,4],itemsDesktopSmall:[979,3],itemsTablet:[768,2],itemsTabletSmall:!1,itemsMobile:[479,1],singleItem:!1,itemsScaleUp:!1,slideSpeed:200,paginationSpeed:800,rewindSpeed:1E3,autoPlay:!1,stopOnHover:!1,navigation:!1,navigationText:["prev","next"],rewindNav:!0,scrollPerPage:!1,pagination:!0,paginationNumbers:!1,
responsive:!0,responsiveRefreshRate:200,responsiveBaseWidth:g,baseClass:"owl-carousel",theme:"owl-theme",lazyLoad:!1,lazyFollow:!0,lazyEffect:"fade",autoHeight:!1,jsonPath:!1,jsonSuccess:!1,dragBeforeAnimFinish:!0,mouseDrag:!0,touchDrag:!0,addClassActive:!1,transitionStyle:!1,beforeUpdate:!1,afterUpdate:!1,beforeInit:!1,afterInit:!1,beforeMove:!1,afterMove:!1,afterAction:!1,startDragging:!1,afterLazyLoad:!1}})(jQuery,window,document);

/* af block 27 */
(function () {
  'use strict';
  var dialog = document.getElementById('asmaa-search-dialog');
  var open = document.getElementById('asmaa-search-open');
  var form = document.getElementById('asmaa-advanced-form');
  var keyword = document.getElementById('asmaa-search-keyword');
  var labels = document.getElementById('asmaa-search-label');
  var sort = document.getElementById('asmaa-search-sort');
  var known = new Set();
  document.querySelectorAll('#Label1 a[href*="/search/label/"]').forEach(function (link) {
    try {
      var value = decodeURIComponent(new URL(link.href).pathname.split('/search/label/')[1]);
      if (!value || known.has(value)) return;
      known.add(value);
      var option = document.createElement('option');
      option.value = value; option.textContent = value; labels.appendChild(option);
    } catch (error) { /* Ignore malformed category links. */ }
  });
  open.addEventListener('click', function () {
    keyword.value = document.querySelector('.writer-search input[name="q"]').value.trim();
    keyword.setCustomValidity('');
    dialog.showModal(); keyword.focus();
  });
  document.getElementById('asmaa-search-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () { open.focus(); });
  keyword.addEventListener('input', function () { keyword.setCustomValidity(''); });
  labels.addEventListener('change', function () { keyword.setCustomValidity(''); });
  function searchURL(origin, words, label, order) {
    var url = new URL('/search', origin);
    var query = words.trim();
    if (label) query += (query ? ' ' : '') + 'label:"' + label.replace(/"/g, '') + '"';
    if (query) url.searchParams.set('q', query);
    url.searchParams.set('sort', order === 'date' ? 'date' : 'relevance');
    url.searchParams.set('max-results', '16');
    return url;
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!keyword.value.trim() && !labels.value) {
      keyword.setCustomValidity('اكتب كلمة للبحث أو اختر تصنيفًا.'); keyword.reportValidity(); return;
    }
    window.location.assign(searchURL(window.location.origin, keyword.value, labels.value, sort.value).href);
  });
}());

/* af block 28 */
(function(){
  'use strict';
  document.querySelectorAll('.post-body h1').forEach(function(old){
    var h=document.createElement('h2');
    Array.from(old.attributes).forEach(function(a){h.setAttribute(a.name,a.value);});
    while(old.firstChild)h.appendChild(old.firstChild);
    old.parentNode.replaceChild(h,old);
  });
})();

/* af block 29 */
(function () {
  'use strict';
  function buildArticleTOC(article) {
    if (article.querySelector('.asmaa-toc')) return;
    var headings = Array.from(article.querySelectorAll('h2,h3')).filter(function (heading) {
      return heading.textContent.trim() && !heading.closest('nav,aside,[hidden],.widget');
    });
    if (headings.length < 3) return;
    var details = document.createElement('details');
    details.className = 'asmaa-toc'; details.open = true;
    var summary = document.createElement('summary'); summary.textContent = 'محتويات المقال';
    var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'محتويات المقال');
    var list = document.createElement('ol');
    var parentItem = null;
    var sublist = null;
    headings.forEach(function (heading, index) {
      if (!heading.id || document.getElementById(heading.id) !== heading) {
        var id = 'asmaa-section-' + (index + 1);
        var suffix = 1;
        while (document.getElementById(id)) { id = 'asmaa-section-' + (index + 1) + '-' + suffix++; }
        heading.id = id;
      }
      heading.classList.add('asmaa-toc-target');
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.textContent = heading.textContent.trim();
      item.appendChild(link);
      if (heading.tagName === 'H3' && parentItem) {
        if (!sublist) { sublist = document.createElement('ol'); parentItem.appendChild(sublist); }
        sublist.appendChild(item);
      } else {
        list.appendChild(item);
        if (heading.tagName === 'H2') { parentItem = item; sublist = null; }
      }
    });
    nav.appendChild(list); details.append(summary, nav); article.prepend(details);
  }
  function init() { document.querySelectorAll('.post-body').forEach(buildArticleTOC); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
}());

/* af block 30 */
(function () {
  'use strict';
  var button = document.getElementById('asmaa-top-button');
  var queued = false;
  function update() {
    button.hidden = window.scrollY < 350;
    queued = false;
  }
  window.addEventListener('scroll', function () {
    if (!queued) { queued = true; window.requestAnimationFrame(update); }
  }, {passive:true});
  window.addEventListener('pageshow', update);
  button.addEventListener('click', function () {
    var target = document.querySelector('.writer-search input[name="q"]');
    if (target) target.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
  update();
}());

/* af block 31 */
(function () {
  'use strict';
  function makeShareLinks(url, title, media) {
    function make(base, params) {
      var result = new URL(base);
      Object.keys(params).forEach(function (key) { result.searchParams.set(key, params[key]); });
      return result.href;
    }
    return [
      ['فيسبوك', 'facebook', make('https://www.facebook.com/sharer/sharer.php', {u:url})],
      ['X', '', make('https://twitter.com/intent/tweet', {url:url,text:title})],
      ['واتساب', 'whatsapp', make('https://wa.me/', {text:title + '\n' + url})],
      ['تليجرام', 'paper-plane', make('https://t.me/share/url', {url:url,text:title})],
      ['لينكدإن', 'linkedin', make('https://www.linkedin.com/sharing/share-offsite/', {url:url})],
      ['Pinterest', 'pinterest-p', make('https://www.pinterest.com/pin/create/button/', media ? {url:url,media:media,description:title} : {url:url,description:title})]
    ];
  }
  function init() {
    document.querySelectorAll('.post-body').forEach(function (article) {
      if (article.dataset.asmaaShared) return;
      article.dataset.asmaaShared = 'true';
      var canonical = document.querySelector('link[rel="canonical"]');
      var url = new URL(canonical ? canonical.href : window.location.href);
      url.search = ''; url.hash = '';
      var heading = document.querySelector('.post-title');
      var title = heading ? heading.textContent.trim() : document.title;
      var box = document.createElement('section'); box.className = 'asmaa-share';
      box.setAttribute('aria-label', 'مشاركة المقال');
      var caption = document.createElement('p'); caption.textContent = 'أعجبك المقال؟ شاركه مع أصدقائك';
      var actions = document.createElement('div'); actions.className = 'as-share-actions';
      var metaImage = document.querySelector('meta[property="og:image"]');
      var articleImage = Array.from(article.querySelectorAll('img')).find(function(img) {
        var src=img.currentSrc||img.getAttribute('data-src')||img.src;
        return src && !/emoji|pixel|spacer|icon/i.test(src) && !(img.complete && img.naturalWidth>0 && img.naturalWidth<100);
      });
      var media = articleImage ? (articleImage.currentSrc||articleImage.getAttribute('data-src')||articleImage.src) : (metaImage ? metaImage.content : '');
      try {var imageURL=new URL(media,location.href);media=media && /^https?:$/.test(imageURL.protocol) ? imageURL.href : '';}catch(e){media='';}
      makeShareLinks(url.href, title, media).forEach(function (platform) {
        var link = document.createElement('a'); link.href = platform[2];
        link.dataset.platform = platform[1] || 'x';
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'مشاركة المقال على ' + platform[0]);
        if (platform[1]) {
          var icon = document.createElement('i'); icon.className = 'fa fa-' + platform[1];
          icon.setAttribute('aria-hidden', 'true'); link.appendChild(icon);
        }
        if (!platform[1]) {var mark=document.createElement('span');mark.className='as-share-mark';mark.textContent='𝕏';mark.setAttribute('aria-hidden','true');link.appendChild(mark);}
        var label=document.createElement('span');label.textContent=platform[0];link.appendChild(label); actions.appendChild(link);
      });
      var status = document.createElement('span'); status.className = 'as-share-status';
      status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
      var copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'نسخ الرابط';
      var copyIcon=document.createElement('i');copyIcon.className='fa fa-link';copyIcon.setAttribute('aria-hidden','true');copy.prepend(copyIcon);
      var manual = document.createElement('input'); manual.type = 'text'; manual.readOnly = true;
      manual.hidden = true; manual.value = url.href; manual.setAttribute('aria-label', 'رابط المقال للنسخ اليدوي');
      copy.addEventListener('click', async function () {
        try {
          await navigator.clipboard.writeText(url.href);
          status.textContent = 'تم نسخ الرابط'; manual.hidden = true;
        } catch (error) {
          manual.hidden = false; manual.focus(); manual.select();
          status.textContent = 'انسخ الرابط المحدد يدويًا.';
        }
      });
      actions.appendChild(copy);
      var youtubeCopy = document.createElement('button'); youtubeCopy.type = 'button';
      youtubeCopy.dataset.platform = 'youtube';
      youtubeCopy.textContent = 'نسخ لمنشور يوتيوب';
      var youtubeIcon = document.createElement('i'); youtubeIcon.className = 'fa fa-youtube-play';
      youtubeIcon.setAttribute('aria-hidden', 'true'); youtubeCopy.prepend(youtubeIcon);
      var youtubeManual = document.createElement('textarea'); youtubeManual.readOnly = true;
      youtubeManual.hidden = true; youtubeManual.rows = 3;
      youtubeManual.setAttribute('aria-label', 'عنوان المقال ورابطه للنسخ إلى منشور يوتيوب');
      youtubeManual.value = title + '\n\n' + url.href;
      youtubeCopy.addEventListener('click', async function () {
        try {
          await navigator.clipboard.writeText(youtubeManual.value);
          youtubeManual.hidden = true;
          status.textContent = 'تم نسخ العنوان والرابط. افتح يوتيوب ← إنشاء منشور، ثم الصق النص وانشره.';
        } catch (error) {
          youtubeManual.hidden = false; youtubeManual.focus(); youtubeManual.select();
          status.textContent = 'انسخ النص المحدد، ثم الصقه في منشور جديد على يوتيوب.';
        }
      });
      actions.appendChild(youtubeCopy);

      if (navigator.share) {
        var nativeButton = document.createElement('button'); nativeButton.type = 'button'; nativeButton.textContent = 'مشاركة أخرى';
        var nativeIcon=document.createElement('i');nativeIcon.className='fa fa-share-alt';nativeIcon.setAttribute('aria-hidden','true');nativeButton.prepend(nativeIcon);
        nativeButton.addEventListener('click', async function () {
          try { await navigator.share({title:title,url:url.href}); }
          catch (error) { if (error.name !== 'AbortError') status.textContent = 'اختر إحدى المنصات أو انسخ الرابط.'; }
        });
        actions.appendChild(nativeButton);
      }
      box.append(caption, actions, status, manual, youtubeManual); article.insertAdjacentElement('afterend', box);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
}());

/* af block 32 */
(function () {
  'use strict';
  function init() {
    document.querySelectorAll('.post-body table').forEach(function (table) {
      if (table.parentElement.classList.contains('asmaa-table-scroll')) return;
      var wrap = document.createElement('div'); wrap.className = 'asmaa-table-scroll';
      wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', 'جدول قابل للتمرير أفقيًا');
      table.parentNode.insertBefore(wrap, table); wrap.appendChild(table);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
}());

/* af block 33 */
(function () {
 function init() {
  var article = document.querySelector('.post-body.entry-content');
  if (!article || document.getElementById('asmaa-reader-tools')) return;
  var box = document.createElement('section'); box.id = 'asmaa-reader-tools'; box.className = 'asmaa-reader-tools';
  var h = document.createElement('h3'); h.textContent = 'مساحة لرأيك';
  var p = document.createElement('p'); p.textContent = 'ما الفكرة التي لفتت انتباهك؟ شاركنا رأيك أو رشّح كتابًا يستحق النقاش.';
  var comment = document.createElement('button'); comment.type = 'button'; comment.textContent = 'اكتب تعليقك';
  comment.addEventListener('click', function() {
   var target = document.getElementById('comments');
   if (!target) { status.textContent = 'صندوق التعليقات غير متاح لهذه الصفحة حاليًا.'; return; }
   target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
  });
  var save = document.createElement('button'); save.type = 'button';
  var status = document.createElement('span'); status.className = 'asmaa-reader-status'; status.setAttribute('role','status');
  var note = document.createElement('small'); note.textContent = 'قائمة القراءة محفوظة في هذا المتصفح فقط، دون تسجيل دخول.';
  var details = document.createElement('details'); var summary = document.createElement('summary'); summary.textContent = 'قائمة القراءة المحفوظة';
  var list = document.createElement('ul'); details.append(summary,list);
  var key = 'asmaa-reading-list-v1'; var entries = [];
  var canonical = document.querySelector('link[rel="canonical"]');
  var url = new URL(canonical ? canonical.href : location.href); url.search = ''; url.hash = '';
  var title = document.querySelector('.post-title'); title = title ? title.textContent.trim() : document.title;
  try { var stored = JSON.parse(localStorage.getItem(key) || '[]');
   if (Array.isArray(stored)) entries = stored.filter(function(e) { try {return typeof e.title === 'string' && new URL(e.url).origin === location.origin;} catch(x) {return false;} }).slice(0,50);
  } catch(e) { status.textContent = 'قد لا يتوفر حفظ المقالات في إعدادات المتصفح الحالية.'; }
  function render() {
   var saved = entries.some(function(e) {return e.url === url.href;});
   save.textContent = saved ? 'إزالة المقال من المحفوظات' : 'احفظ للقراءة لاحقًا'; save.setAttribute('aria-pressed',String(saved));
   list.textContent = '';
   entries.forEach(function(e) {var li=document.createElement('li'),a=document.createElement('a'); a.href=e.url; a.textContent=e.title;li.appendChild(a);list.appendChild(li);});
   if (!entries.length) {var li=document.createElement('li');li.textContent='لم تحفظ مقالات بعد.';list.appendChild(li);}
  }
  save.addEventListener('click',function() {
   var saved=entries.some(function(e){return e.url===url.href;});
   var next=entries.filter(function(e){return e.url!==url.href;});
   if (!saved) next.unshift({url:url.href,title:title}); next=next.slice(0,50);
   try {localStorage.setItem(key,JSON.stringify(next));entries=next;render();status.textContent=saved?'تمت إزالة المقال.':'تم حفظ المقال للقراءة لاحقًا.';}
   catch(e) {status.textContent='تعذّر الحفظ. تحقق من السماح بتخزين بيانات الموقع في المتصفح.';}
  });
  render(); box.append(h,p,comment,save,status,note,details);article.insertAdjacentElement('afterend',box);
 }
 if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

/* af block 34 */
(function(){
 function init(){
  var article=document.querySelector('.post-body.entry-content');
  if(!article || document.getElementById('asmaa-reading-progress'))return;
  var copy=article.cloneNode(true);copy.querySelectorAll('script,style,.asmaa-toc').forEach(function(e){e.remove();});
  var text=copy.textContent.trim();var words=text?text.split(/\s+/).length:0;
  if(words<100)return;
  var time=document.createElement('p');time.className='asmaa-reading-time';
  var mins=Math.max(1,Math.ceil(words/200));time.innerHTML='<i class="fa fa-clock-o" aria-hidden="true" style="margin-left:7px;color:#d4a96a;font-size:15px;vertical-align:middle;"></i><span>وقت قراءة المقال: نحو '+mins+' دقيقة</span>';article.before(time);
  var bar=document.createElement('div');bar.id='asmaa-reading-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  var pending=false;
  function update(){pending=false;var rect=article.getBoundingClientRect();var start=rect.top+window.scrollY;var distance=rect.height-window.innerHeight;
   var ratio=distance>0?Math.max(0,Math.min(1,(window.scrollY-start)/distance)):(rect.bottom<=window.innerHeight?1:0);
   bar.style.transform='scaleX('+ratio+')';
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  if(window.ResizeObserver)new ResizeObserver(schedule).observe(article);schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 35 */
(function(){
  function cleanSocial(){
    document.querySelectorAll('#sidebar-wrapper a, .writer-connect a, #social li a').forEach(function(a){
      var label=(a.textContent||'').replace(/\s+/g,' ').trim();
      if(/count\s*=/i.test(label) || /facebook count/i.test(label)){
        var li=a.closest('li'); if(li) li.remove(); else a.remove();
      }
    });
  }
  function ready(fn){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn); else fn(); }
  ready(cleanSocial);
})();

/* af block 36 */
(function(){
 function init(){
 document.querySelectorAll('.asmaa-card-cover').forEach(function(card){
  var tried=false;
  function valid(raw){if(typeof raw!=='string'||!raw.trim())return null;try{var u=new URL(raw,location.origin);return /^https?:$/.test(u.protocol)?u.href:null;}catch(e){return null;}}
  function fallback(){
   if(tried)return;tried=true;
   var old=card.querySelector('img');if(old)old.remove();
   var id=card.dataset.postId;if(!/^\d+$/.test(id))return;
   var controller=new AbortController(),timer=setTimeout(function(){controller.abort();},8000);
   fetch('/feeds/posts/default/'+id+'?alt=json',{signal:controller.signal})
    .then(function(r){if(!r.ok)throw Error('feed');return r.json();})
    .then(function(data){
     var entry=data.entry||{},doc=new DOMParser().parseFromString((entry.content||{}).$t||'','text/html');
     var urls=[];
     doc.querySelectorAll('img').forEach(function(img){
      var w=Number(img.getAttribute('width')),h=Number(img.getAttribute('height'));
      if((w>0&&w<80)||(h>0&&h<60))return;
      var u=valid(img.getAttribute('data-src')||img.getAttribute('src'));
      if(u&&!/pixel|emoji|icon|spacer|tracking/i.test(u))urls.push(u);
     });
     if(entry.media$thumbnail){var thumb=valid(entry.media$thumbnail.url);if(thumb)urls.push(thumb.replace('/s72-c/','/s640/'));}
     doc.querySelectorAll('iframe,a').forEach(function(el){
      var raw=el.getAttribute('src')||el.getAttribute('href'),u;try{u=new URL(raw);}catch(e){return;}
      var id='';if(/^(www\.)?(youtube\.com|youtube-nocookie\.com)$/.test(u.hostname))id=u.searchParams.get('v')||u.pathname.split('/embed/')[1]||'';
      else if(u.hostname==='youtu.be')id=u.pathname.slice(1);
      if(/^[\w-]{11}$/.test(id))urls.push('https://i.ytimg.com/vi/'+id+'/hqdefault.jpg');
     });
     var index=0;
     function next(){if(index>=urls.length)return;var img=new Image();img.className='asmaa-cover-img';img.alt=card.getAttribute('aria-label')||'';img.decoding='async';
      img.onload=function(){if(img.naturalWidth<80||img.naturalHeight<60){next();return;}card.appendChild(img);};img.onerror=next;img.src=urls[index++];}
     next();
    }).catch(function(){}).finally(function(){clearTimeout(timer);});
  }
  var img=card.querySelector('img');
  if(!img){fallback();return;}
  img.addEventListener('error',fallback,{once:true});
  img.addEventListener('load',function(){if(img.naturalWidth<80||img.naturalHeight<60)fallback();},{once:true});
  if(img.complete&&(!img.naturalWidth||img.naturalWidth<80||img.naturalHeight<60))fallback();
 });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 37 */
(function(){'use strict';
function init(){
var nav=document.getElementById('af-social-links'),social=document.getElementById('af-social-toggle');

function expand(open){
  nav.hidden=!open;
  social.setAttribute('aria-expanded',String(open));
  social.setAttribute('aria-label',open?'إغلاق قنوات التواصل':'فتح قنوات التواصل');
  social.title=open?'إغلاق قنوات التواصل':'فتح قنوات التواصل';
  var iconSpan=social.querySelector('span')||social;
  iconSpan.innerHTML=open?'&#10005;':'&#8599;';
  if(open){social.classList.add('active');}else{social.classList.remove('active');}
}
social.hidden=false;
social.addEventListener('click',function(e){
  e.preventDefault();
  e.stopPropagation();
  expand(nav.hidden);
});
document.addEventListener('click',function(e){
  if(!e.target.closest('#af-tools')&&!nav.hidden){
    expand(false);
  }
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&!nav.hidden){
    expand(false);
    social.focus();
  }
});
document.querySelectorAll('#nav-menu1 a').forEach(function(a){try{var u=new URL(a.href,location.href);if(u.origin===location.origin&&decodeURIComponent(u.pathname)===decodeURIComponent(location.pathname)&&u.searchParams.get('q')===new URL(location.href).searchParams.get('q'))a.setAttribute('aria-current','page');}catch(e){}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();

/* af block 38 */
(function(){
  var open=document.getElementById('decode-drawer-open'),
      drawer=document.getElementById('decode-mobile-drawer'),
      back=document.getElementById('decode-drawer-backdrop'),
      close=document.getElementById('decode-drawer-close');
  if(!open||!drawer||open.getAttribute('data-af-bound')==='1'){return;}
  open.setAttribute('data-af-bound','1');
  function setOpen(v){
    drawer.classList.toggle('active',v);
    drawer.setAttribute('aria-hidden',v?'false':'true');
    open.setAttribute('aria-expanded',v?'true':'false');
    if(back){back.classList.toggle('active',v);back.setAttribute('aria-hidden',v?'false':'true');}
    document.body.style.overflow=v?'hidden':'';
    if(v&&close){try{close.focus();}catch(e){}}
  }
  drawer.setAttribute('aria-hidden','true');
  open.addEventListener('click',function(e){e.preventDefault();setOpen(!drawer.classList.contains('active'));});
  if(close){close.addEventListener('click',function(e){e.preventDefault();setOpen(false);try{open.focus();}catch(err){}});}
  if(back){back.addEventListener('click',function(){setOpen(false);});}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('active')){setOpen(false);}});
  drawer.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(a&&(a.getAttribute('href')||'')!=='#'){setOpen(false);}});
})();

/* af block 39 */
//
/* ========================================================
   ✦ DeCode Cinematic Slider and Smart Load More Engine
   ======================================================== */
(function(){
  // --- ADAPTIVE ASPECT-RATIO & ULTRA-HD IMAGE ENGINE ---
  function upgradeAndClassifyImage(img){
    if(!img) return;

    var src = img.getAttribute('src') || '';
    if(!src) return;

    var newSrc = src;
    if(src.indexOf('img.youtube.com') !== -1){
      if(src.indexOf('/default.jpg') !== -1){
        newSrc = src.replace('/default.jpg', '/hqdefault.jpg');
      }
    } else if(src.indexOf('blogger.googleusercontent.com') !== -1 || src.indexOf('bp.blogspot.com') !== -1){
      newSrc = window.afPerfImageURL(src);
    }

    if(newSrc !== src){
      img.setAttribute('src', newSrc);
    }

    function applyRatio(){
      var nw = img.naturalWidth;
      var nh = img.naturalHeight;
      if(!nw || !nh) return;

      var ratio = nw / nh;
      var parent = img.closest('.asmaa-card-image, .decode-slide-thumb-wrap, .block-image');
      if(!parent) return;

      parent.classList.remove('is-landscape', 'is-portrait', 'is-square');
      if(ratio > 1.25){
        parent.classList.add('is-landscape');
        parent.setAttribute('data-ratio', 'landscape');
      } else if(ratio < 0.85){
        parent.classList.add('is-portrait');
        parent.setAttribute('data-ratio', 'portrait');
      } else {
        parent.classList.add('is-square');
        parent.setAttribute('data-ratio', 'square');
      }

      if((ratio <= 1.25) && !parent.querySelector('.decode-ambient-backdrop')){
        var backdrop = document.createElement('div');
        backdrop.className = 'decode-ambient-backdrop';
        backdrop.style.backgroundImage = 'url(' + (img.currentSrc || newSrc) + ')';
        parent.insertBefore(backdrop, parent.firstChild);
      }
    }

    if(img.complete && img.naturalWidth > 0){
      applyRatio();
    } else {
      img.addEventListener('load', applyRatio, {once:true});
    }
  }

  
  function updateCardReadingTimes(scope){
    var root = scope || document;
    var items = root.querySelectorAll('.decode-card-reading-time');
    items.forEach(function(item){
      var snip = item.getAttribute('data-snippet') || '';
      var words = snip.trim().split(/\s+/).length;
      var mins = Math.max(3, Math.min(8, Math.round(words / 6)));
      item.innerHTML = '<i class="fa fa-clock-o"></i> ' + mins + ' دقائق قراءة';
    });
  }

  function initAdaptiveImages(scope){
    var root = scope || document;
    var imgs = root.querySelectorAll('.asmaa-cover-img, .decode-slide-thumb, .block-image img');
    imgs.forEach(upgradeAndClassifyImage);
  }

    // --- 1. FEATURED CINEMATIC SLIDER ---
  function initFeaturedSliders(){
    var reviews=document.getElementById('decode-featured-showcase');
    var news=document.getElementById('decode-news-showcase');
    if(!reviews && !news)return;
    // Publish a news item with one of these labels; keep its existing labels too.
    var newsLabels=['أخبار','أخبار أدبية','أخبار ثقافية','فعاليات','مؤتمرات','معارض الكتب','جوائز أدبية'];
    var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    function normalized(text){return (text||'').replace(/[أإآ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u065F\u0670\u0640]/g,'').toLowerCase();}
    function isNews(entry){return (entry.category||[]).some(function(c){return /اخبار|احداث|فعاليات|موتمرات|موتمر|معارض|معرض|جوايز|جايزه/.test(normalized(c.term));});}
    function url(value){if(typeof value!=='string'||!value.trim())return '';try{var u=new URL(value,location.href);return /^https?:$/.test(u.protocol)?u.href:'';}catch(e){return '';}}
    function request(path){return window.afFeedJSON(path).then(function(data){return (data&&data.feed&&data.feed.entry)||[];});}
    function merge(entries){
      var seen={};
      return entries.filter(function(e){var key=(e.id&&e.id.$t)||((e.link||[]).find(function(l){return l.rel==='alternate';})||{}).href;if(!key||seen[key])return false;seen[key]=true;return true;})
        .sort(function(a,b){return Date.parse((b.published||{}).$t||0)-Date.parse((a.published||{}).$t||0);});
    }
    function shortPreview(value){
      var clean=String(value||'').replace(/\s+/g,' ').trim(),limit=120;
      if(clean.length<=limit)return clean;
      var cut=clean.slice(0,limit-1),space=cut.lastIndexOf(' ');
      if(space>=70)cut=cut.slice(0,space);
      return cut.replace(/[\s،,;؛:.]+$/g,'')+'…';
    }
    function descriptionLead(doc,entry){
      function textOf(el){
        var copy=el.cloneNode(true);
        copy.querySelectorAll('script,style,iframe,button,nav,footer,[hidden],[aria-hidden="true"]').forEach(function(n){n.remove();});
        return (copy.textContent||'').replace(/\s+/g,' ').trim();
      }
      function useful(el){
        if(el.closest('nav,footer,button,figure,figcaption,[hidden],[aria-hidden="true"]'))return '';
        var text=textOf(el);
        if(text.length<50||/^(?:العنوان|اسم الكتاب|الكاتب|المؤلف|دار النشر|رقم\s*ISBN|غلاف)\s*[:：—-]/i.test(text))return '';
        return text;
      }
      var meta=doc.querySelector('meta[name="description"],meta[property="og:description"]');
      if(meta&&meta.content&&meta.content.trim())return shortPreview(meta.content);
      if(entry.summary&&entry.summary.$t){
        var summaryDoc=new DOMParser().parseFromString(entry.summary.$t,'text/html');
        var summary=textOf(summaryDoc.body);
        if(summary.length>=50)return shortPreview(summary);
      }
      var preferred=doc.querySelectorAll('p.lead,p.af-dek,p.af-standfirst,p[itemprop="description"],p.description');
      for(var i=0;i<preferred.length;i++){var lead=useful(preferred[i]);if(lead)return shortPreview(lead);}
      var paragraphs=doc.querySelectorAll('p');
      for(var j=0;j<paragraphs.length;j++){var paragraph=useful(paragraphs[j]);if(paragraph)return shortPreview(paragraph);}
      var fallback=doc.body.cloneNode(true);
      fallback.querySelectorAll('style,script,iframe,meta,link,noscript,nav,footer,button,h1,h2,h3,h4,h5,h6,figure,figcaption,[hidden],[aria-hidden="true"]').forEach(function(el){el.remove();});
      return shortPreview(textOf(fallback));
    }
    function item(entry){
      var postLink=(entry.link||[]).find(function(l){return l.rel==='alternate';});
      var href=url(postLink&&postLink.href);
      if(!href)return null;
      var raw=(entry.content||entry.summary||{}).$t||'';
      var doc=new DOMParser().parseFromString(raw,'text/html');
      var preview=descriptionLead(doc,entry);
      doc.querySelectorAll('style,script,iframe,meta,link,noscript').forEach(function(el){el.remove();});
      var thumb=(entry.media$thumbnail||{}).url||'';
      if(!thumb){var img=doc.querySelector('img[src]');if(img)thumb=img.getAttribute('src');}
      var text=(doc.body.textContent||'').replace(/\s+/g,' ').trim();
      var categories=(entry.category||[]).map(function(c){return c.term;});
      var category=(isNews(entry)?categories.find(function(c){return isNews({category:[{term:c}]});}):categories[0])||'مراجعات الكتب';
      var date=new Date((entry.published||{}).$t||'');
      return {title:(entry.title||{}).$t||'اقرأ الموضوع',url:href,thumb:url(thumb),category:category,
        categoryUrl:'/search/label/'+encodeURIComponent(category),date:isNaN(date.getTime())?'':date.toLocaleDateString('ar-EG',{day:'numeric',month:'short',year:'numeric'}),
        snippet:preview,readTime:Math.max(1,Math.ceil(text.split(/\s+/).length/200))+' دقائق قراءة'};
    }
    // Convert only the seven valid entries that the carousel can display.
    function firstItems(entries){
      var results=[];
      for(var i=0;i<entries.length&&results.length<7;i++){
        var value=item(entries[i]);if(value)results.push(value);
      }
      return results;
    }
    function node(tag,cls,text){var el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
    function link(cls,href,text){var el=node('a',cls,text);el.href=href;return el;}
    function empty(showcase,failed,kind){
      if(!showcase)return;
      var track=showcase.querySelector('.decode-slider-track');track.textContent='';
      var status=node('div','decode-slider-placeholder');status.setAttribute('role','status');
      status.appendChild(document.createTextNode(failed?'تعذر تحميل '+kind+' حاليا. ':kind==='الأخبار'?'لا توجد أخبار مصنفة في هذا القسم حتى الآن. ':'لا توجد مراجعات منشورة في هذا القسم حتى الآن. '));
      status.appendChild(link('',kind==='الأخبار'?'/search/label/'+encodeURIComponent('أخبار'):'/search?max-results=16',failed?'تصفح الأرشيف':'تصفح قسم الأخبار'));
      track.appendChild(status);
      showcase.querySelectorAll('.decode-slider-arrow').forEach(function(b){b.disabled=true;});
    }
    function carousel(showcase,items,kind){
      if(!showcase)return;
      items=items.filter(Boolean).slice(0,7);
      if(!items.length){empty(showcase,false,kind);return;}
      var track=showcase.querySelector('.decode-slider-track');
      var dots=showcase.querySelector('.decode-slider-dots');
      var prev=showcase.querySelector('.decode-slider-arrow.prev');
      var next=showcase.querySelector('.decode-slider-arrow.next');
      var status=showcase.querySelector('.asmaa-slider-status');
      var index=0,timer=0,visible=true,hovered=false,focusWithin=false;
      var startX=0,startY=0,touching=false,swiped=false;
      var isNewsSection=kind==='الأخبار';
      track.textContent='';if(dots)dots.textContent='';
      showcase.setAttribute('aria-roledescription','عارض شرائح');
      if(!status){status=node('span','asmaa-slider-status');status.setAttribute('aria-live','polite');showcase.appendChild(status);}
      items.forEach(function(entry,i){
        var slide=node('div','decode-slide');slide.setAttribute('role','group');slide.setAttribute('aria-label',(i+1)+' من '+items.length);
        var imageLink=link('decode-slide-thumb-wrap',entry.url);imageLink.setAttribute('aria-label',entry.title);
        if(entry.thumb){
          var image=node('img','decode-slide-thumb');image.src=entry.thumb;image.alt=entry.title;image.loading=i===0&&!isNewsSection?'eager':'lazy';image.fetchPriority=i===0&&!isNewsSection?'high':'low';image.decoding='async';image.width=200;image.height=200;
          image.addEventListener('error',function(){image.remove();imageLink.classList.add('asmaa-no-thumb');imageLink.appendChild(node('i','fa '+(isNewsSection?'fa-newspaper-o':'fa-book')));},{once:true});
          imageLink.appendChild(image);
          upgradeAndClassifyImage(image);
        }else{imageLink.classList.add('asmaa-no-thumb');imageLink.appendChild(node('i','fa '+(isNewsSection?'fa-newspaper-o':'fa-book')));}
        imageLink.appendChild(node('span','decode-slide-badge',isNewsSection?'متابعة ثقافية ✦':'ترشيح مميز ✦'));
        var content=node('div','decode-slide-content');var meta=node('div','decode-slide-meta');
        meta.appendChild(link('decode-slide-label',entry.categoryUrl,entry.category));
        if(entry.date)meta.appendChild(node('span','',entry.date));
        meta.appendChild(node('span','',entry.readTime));content.appendChild(meta);
        var heading=node('h2','decode-slide-title');heading.appendChild(link('',entry.url,entry.title));content.appendChild(heading);
        if(entry.snippet)content.appendChild(node('p','decode-slide-snippet',entry.snippet));
        content.appendChild(link('decode-slide-cta',entry.url,isNewsSection?'اقرأ الخبر والتفاصيل ←':'اقرأ المراجعة كاملة ←'));
        slide.append(imageLink,content);track.appendChild(slide);
        if(dots){var dot=node('button','decode-slider-dot');dot.type='button';dot.setAttribute('aria-label','عرض '+(isNewsSection?'الخبر':'المراجعة')+' '+(i+1));dot.addEventListener('click',function(){go(i,true);restart();});dots.appendChild(dot);}
      });
      var slides=Array.from(track.children);
      function go(value,announce){
        index=(value+items.length)%items.length;
        track.style.transform='translateX('+(index*100)+'%)';
        slides.forEach(function(slide,i){slide.setAttribute('aria-hidden',String(i!==index));slide.inert=i!==index;});
        if(dots)Array.from(dots.children).forEach(function(dot,i){dot.classList.toggle('active',i===index);if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
        if(announce)status.textContent=(index+1)+' من '+items.length+': '+items[index].title;
      }
      function stop(){if(timer){clearInterval(timer);timer=0;}}
      function restart(){stop();if(items.length>1&&!motion.matches&&!document.hidden&&visible&&!hovered&&!focusWithin&&!touching)timer=setInterval(function(){go(index+1,false);},7000);}
      if(prev){prev.disabled=items.length<2;prev.addEventListener('click',function(){go(index-1,true);restart();});}
      if(next){next.disabled=items.length<2;next.addEventListener('click',function(){go(index+1,true);restart();});}
      showcase.addEventListener('mouseenter',function(){hovered=true;stop();});
      showcase.addEventListener('mouseleave',function(){hovered=false;restart();});
      showcase.addEventListener('focusin',function(){focusWithin=true;stop();});
      showcase.addEventListener('focusout',function(e){focusWithin=showcase.contains(e.relatedTarget);restart();});
      showcase.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowLeft'?1:-1),true);}});
      showcase.addEventListener('touchstart',function(e){startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;touching=true;swiped=false;stop();},{passive:true});
      showcase.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){swiped=true;go(index+(dx>0?1:-1),true);}touching=false;restart();setTimeout(function(){swiped=false;},300);},{passive:true});
      showcase.addEventListener('touchcancel',function(){touching=false;restart();},{passive:true});
      showcase.addEventListener('click',function(e){if(swiped&&e.target.closest('a')){e.preventDefault();e.stopPropagation();}},true);
      document.addEventListener('visibilitychange',restart);
      if(motion.addEventListener)motion.addEventListener('change',restart);
      if(window.IntersectionObserver)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;restart();}).observe(showcase);
      go(0,false);restart();
    }
    var recent=request('/feeds/posts/default?alt=json&max-results=12').then(function(entries){var candidates=merge(entries).filter(function(e){return !isNews(e);});return candidates.length>=7||entries.length<12?entries:request('/feeds/posts/default?alt=json&max-results=50');});
    if(reviews)recent.then(function(entries){carousel(reviews,firstItems(merge(entries).filter(function(e){return !isNews(e);})),'المراجعات');}).catch(function(){empty(reviews,true,'المراجعات');});
    if(news){window.afPerfVisible(news,function(){
      var newsRequests=newsLabels.map(function(label){return request('/feeds/posts/default/-/'+encodeURIComponent(label)+'?alt=json&max-results=7').then(function(entries){return {entries:entries,ok:true};}).catch(function(){return {entries:[],ok:false};});});
      newsRequests.push(recent.then(function(entries){return {entries:entries.filter(isNews),ok:true};}).catch(function(){return {entries:[],ok:false};}));
      Promise.all(newsRequests).then(function(results){
        if(!results.some(function(r){return r.ok;})){empty(news,true,'الأخبار');return;}
        var entries=merge([].concat.apply([],results.map(function(r){return r.entries;}))).filter(isNews);
        carousel(news,firstItems(entries),'الأخبار');
      });
    });
    }
  }


  // --- 2. SMART AJAX LOAD MORE ENGINE ---
  function initSmartLoadMore(){
    var wrap = document.getElementById('decode-load-more-wrap');
    var btn = document.getElementById('decode-load-more-btn');
    var status = document.getElementById('decode-lm-status');
    var blogPostsContainer = document.querySelector('.blog-posts');
    if(!wrap || !btn || !blogPostsContainer) return;

    var currentOlderUrl = '';
    var olderLink = document.querySelector('#blog-pager-older-link a, .blog-pager-older-link, a.older-posts-link');
    if(olderLink && olderLink.href){
      currentOlderUrl = olderLink.href;
    }

    if(!currentOlderUrl){
      wrap.style.display = 'none';
      return;
    }

    var isLoading = false;

    btn.addEventListener('click', function(e){
      e.preventDefault();
      if(isLoading || !currentOlderUrl) return;

      isLoading = true;
      var spinner = btn.querySelector('.decode-lm-spinner');
      var label = btn.querySelector('.decode-lm-label');
      var icon = btn.querySelector('.decode-lm-icon');

      if(spinner) spinner.style.display = 'inline-block';
      if(icon) icon.style.display = 'none';
      if(label) label.textContent = 'جارٍ جلب المزيد من المقالات...';
      btn.style.opacity = '0.85';
      btn.style.pointerEvents = 'none';

      fetch(currentOlderUrl)
        .then(function(res){
          if(!res.ok) throw new Error('Fetch failed');
          return res.text();
        })
        .then(function(html){
          var parser = new DOMParser();
          var doc = parser.parseFromString(html, 'text/html');

          var newPostOuters = doc.querySelectorAll('.blog-posts .post-outer, .blog-posts .date-outer');
          if(!newPostOuters.length){
            newPostOuters = doc.querySelectorAll('.blog-posts .post');
          }

          if(!newPostOuters.length){
            onReachedEnd();
            return;
          }

          var delay = 0;
          newPostOuters.forEach(function(elem){
            var clone = elem.cloneNode(true);
            clone.classList.add('decode-card-entering');
            clone.style.animationDelay = (delay * 0.08) + 's';
            delay++;
            blogPostsContainer.appendChild(clone);
            initAdaptiveImages(clone); updateCardReadingTimes(clone);
          });

          var nextOlder = doc.querySelector('#blog-pager-older-link a, .blog-pager-older-link, a.older-posts-link');
          if(nextOlder && nextOlder.href && nextOlder.href !== currentOlderUrl){
            currentOlderUrl = nextOlder.href;
            resetButton();
          } else {
            onReachedEnd();
          }
        })
        .catch(function(err){
          console.warn('[DeCode Load More] Fallback:', err);
          location.href = currentOlderUrl;
        });
    });

    function resetButton(){
      isLoading = false;
      var spinner = btn.querySelector('.decode-lm-spinner');
      var label = btn.querySelector('.decode-lm-label');
      var icon = btn.querySelector('.decode-lm-icon');
      if(spinner) spinner.style.display = 'none';
      if(icon) icon.style.display = 'inline-block';
      if(label) label.textContent = 'استكشف المزيد من المقالات الأدبية';
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    }

    function onReachedEnd(){
      isLoading = false;
      btn.style.display = 'none';
      if(status){
        status.style.display = 'block';
        status.innerHTML = '<span style="color:#d4a96a;margin-left:6px;">✦</span> وصلت إلى نهاية الأرشيف • نتمنى لك قراءة ممتعة!';
      }
    }
  }

  // --- INITIALIZATION ---
  function initAll(){
    initAdaptiveImages(); updateCardReadingTimes();
    initFeaturedSliders();
    initSmartLoadMore();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
//

/* af block 40 */
//
//

//
(function(){
  function initReadingTools(){
    var article = document.querySelector('.post-body.entry-content');
    if(!article) return;

    // Client-side Multi-Author Guarantee (Pro4Egy & Dr. Asmaa Fouad)
    try {
      var nameEl = document.querySelector('.decode-top-author-name');
      var nameTxt = nameEl ? nameEl.textContent.trim().toLowerCase() : '';
      var isPro4 = nameTxt.indexOf('pro4egy') !== -1 || nameTxt.indexOf('pro 4 egy') !== -1;
      var isAsmaa = !isPro4 && (nameTxt.indexOf('أسماء') !== -1 || nameTxt.indexOf('asmaa') !== -1 || nameTxt === '' || nameTxt.indexOf('admin') !== -1 || nameTxt.indexOf('fouad') !== -1);

      if (isPro4) {
        var avWrap = document.querySelector('.decode-top-author-avatar-wrap');
        if (avWrap) {
          var targetImg = avWrap.querySelector('img, .decode-top-author-img');
          if (!targetImg) {
            var fallbackDiv = avWrap.querySelector('.decode-top-author-avatar-fallback');
            if (fallbackDiv) {
              targetImg = document.createElement('img');
              targetImg.className = 'avatar photo decode-top-author-img decode-author-img-pro4egy';
              targetImg.width = 68;
              targetImg.height = 68;
              targetImg.alt = 'Pro4Egy Creative Studio';
              fallbackDiv.replaceWith(targetImg);
            }
          }
          if (targetImg) {
            targetImg.src = 'https://files.catbox.moe/fegycd.png';
            targetImg.classList.add('decode-author-img-pro4egy');
          }
        }
        var rTag = document.querySelector('.decode-author-role-tag');
        if (rTag) {
          rTag.className = 'decode-author-role-tag decode-role-pro4egy';
          rTag.innerHTML = '<i class="fa fa-bolt"></i> إدارة مواقع وسوشيال ميديا';
        }
        var bLine = document.querySelector('.decode-top-author-bio-line');
        if (bLine) {
          bLine.textContent = 'شركة متخصصة في إدارة وتطوير المواقع وصفحات التواصل الاجتماعي وصناعة المحتوى الرقمي';
        }
        var vPill = document.querySelector('.decode-blue-verified-pill');
        if (vPill) {
          vPill.innerHTML = '<i class="fa fa-check-circle"></i> استوديو موثق';
        }
      } else if (isAsmaa) {
        var avWrap = document.querySelector('.decode-top-author-avatar-wrap');
        if (avWrap) {
          var targetImg = avWrap.querySelector('img, .decode-top-author-img');
          if (!targetImg) {
            var fallbackDiv = avWrap.querySelector('.decode-top-author-avatar-fallback');
            if (fallbackDiv) {
              targetImg = document.createElement('img');
              targetImg.className = 'avatar photo decode-top-author-img';
              targetImg.width = 68;
              targetImg.height = 68;
              targetImg.alt = 'د. أسماء فؤاد';
              fallbackDiv.replaceWith(targetImg);
            }
          }
          if (targetImg) {
            targetImg.src = 'https://files.catbox.moe/srbs9k.png';
            targetImg.classList.remove('decode-author-img-pro4egy');
          }
        }
        var rTag = document.querySelector('.decode-author-role-tag');
        if (rTag) {
          rTag.className = 'decode-author-role-tag';
          rTag.textContent = 'كاتبة وروائية';
        }
        var bLine = document.querySelector('.decode-top-author-bio-line');
        if (bLine) {
          bLine.textContent = 'كاتبة وروائية وصانعة محتوى أدبي • مؤسسة نادي القراءة ومقدمة بودكاست الحكاية ومراجعات الكتب والروايات';
        }
        var vPill = document.querySelector('.decode-blue-verified-pill');
        if (vPill) {
          vPill.innerHTML = '<i class="fa fa-check-circle"></i> موثق';
        }
      }
    } catch(e){}

    // Inject Floating Tools Pill if not already present
    if(!document.getElementById('decode-floating-reading-tools')){
      var tools = document.createElement('div');
      tools.id = 'decode-floating-reading-tools';
      tools.className = 'decode-floating-reading-tools';
      tools.setAttribute('aria-label', 'أدوات القارئ');

      tools.innerHTML = [
        '<button type="button" class="decode-tool-btn" id="decode-font-inc" title="تكبير الخط" aria-label="تكبير الخط"><span>A+</span></button>',
        '<span id="decode-floating-font-val" class="decode-tool-font-val">19px</span>',
        '<button type="button" class="decode-tool-btn" id="decode-font-dec" title="تصغير الخط" aria-label="تصغير الخط"><span>A-</span></button>',
        '<div class="decode-tool-divider"></div>',
        '<button type="button" class="decode-tool-btn" id="decode-copy-link" title="نسخ رابط المقال" aria-label="نسخ رابط المقال"><i class="fa fa-link"></i></button>',
        '<button type="button" class="decode-tool-btn" id="decode-scroll-comments" title="الانتقال للتعليقات" aria-label="الانتقال للتعليقات"><i class="fa fa-comments-o"></i></button>'
      ].join('');

      document.body.appendChild(tools);
    }

    var currentSize = parseFloat(getComputedStyle(article).fontSize)||19;
    var minSize = 16;
    var maxSize = 27;

    function resetFontSize(){
      article.classList.remove('asmaa-reader-resized');
      article.style.removeProperty('--asmaa-reader-font-size');
      currentSize=parseFloat(getComputedStyle(article).fontSize)||19;
      ['decode-floating-font-val','decode-inline-font-val'].forEach(function(id){var el=document.getElementById(id);if(el)el.textContent='أصلي';});
    }
    function applyFontSize(size){
      currentSize=Math.max(minSize,Math.min(maxSize,size));
      article.style.setProperty('--asmaa-reader-font-size',currentSize+'px');
      article.classList.add('asmaa-reader-resized');
      ['decode-floating-font-val','decode-inline-font-val'].forEach(function(id){var el=document.getElementById(id);if(el)el.textContent=Math.round(currentSize)+'px';});
    }
    var floating=document.getElementById('decode-floating-reading-tools');
    if(floating&&!document.getElementById('asmaa-font-reset')){
      var reset=document.createElement('button');reset.id='asmaa-font-reset';reset.type='button';reset.className='decode-tool-btn';reset.textContent='أصلي';reset.title='استعادة تنسيق المقال الأصلي';
      reset.addEventListener('click',resetFontSize);floating.appendChild(reset);
    }
    article.addEventListener('asmaa-original-restored',function(){currentSize=parseFloat(getComputedStyle(article).fontSize)||19;});
    resetFontSize();

    // Attach listeners to both floating and inline buttons
    function wireButtons(incId, decId){
      var btnInc = document.getElementById(incId);
      if(btnInc){
        btnInc.addEventListener('click', function(e){
          e.preventDefault();
          applyFontSize(currentSize + 1.5);
        });
      }
      var btnDec = document.getElementById(decId);
      if(btnDec){
        btnDec.addEventListener('click', function(e){
          e.preventDefault();
          applyFontSize(currentSize - 1.5);
        });
      }
    }

    wireButtons('decode-font-inc', 'decode-font-dec');
    wireButtons('decode-inline-font-inc', 'decode-inline-font-dec');

    // Copy link button
    var btnCopy = document.getElementById('decode-copy-link');
    if(btnCopy){
      btnCopy.addEventListener('click', function(e){
        e.preventDefault();
        var url = window.location.href;
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(url).then(showToast).catch(function(){ fallbackCopy(url); });
        } else {
          fallbackCopy(url);
        }
      });
    }

    function fallbackCopy(url){
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(); } catch(e){}
      ta.remove();
    }

    // Scroll comments button
    var btnComm = document.getElementById('decode-scroll-comments');
    if(btnComm){
      btnComm.addEventListener('click', function(e){
        e.preventDefault();
        var c = document.getElementById('comments');
        if(c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    function showToast(){
      var toast = document.getElementById('decode-copy-toast');
      if(!toast){
        toast = document.createElement('div');
        toast.id = 'decode-copy-toast';
        toast.className = 'decode-copy-toast';
        toast.innerHTML = '<i class="fa fa-check-circle"></i> تم نسخ رابط المقال بنجاح ✨';
        document.body.appendChild(toast);
      }
      toast.classList.add('is-active');
      setTimeout(function(){ toast.classList.remove('is-active'); }, 2600);
    }

    // Keep each article's authored formatting on first load.
    try{localStorage.removeItem('decode_saved_font_size');}catch(e){}
  }

  if(document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReadingTools);
  } else {
    initReadingTools();
  }
})();
//

//
//

/* af block 41 */
(function () {
  'use strict';
  function initCommentsEnhancer() {
    var commentsSection = document.getElementById('comments');
    if (!commentsSection) return;

    var articleUrl = window.location.pathname;
    var articleStorageKey = 'decode_art_rating_' + articleUrl;

    // 1. Inject Top Article Rating & Literary Discussion Card
    if (!document.getElementById('decode-comments-rating-card')) {
      var ratingCard = document.createElement('div');
      ratingCard.id = 'decode-comments-rating-card';
      ratingCard.className = 'decode-comments-rating-card';
      ratingCard.setAttribute('aria-label', 'تقييم القراء للموضوع');

      var savedArtRating = parseInt(localStorage.getItem(articleStorageKey), 10) || 5;
      var hasVoted = !!localStorage.getItem(articleStorageKey);

      var starLabels = [
        'يحتاج لمزيد من التفصيل 💭',
        'محتوى مفيد وجيد 📖',
        'مقال قيّم ومميز ✨',
        'رائع وملهم جداً 🌟',
        'تحفة أدبية استثنائية! 👑'
      ];

      ratingCard.innerHTML = [
        '<div class="decode-rating-card-header">',
          '<div class="decode-rating-score-box">',
            '<div class="decode-score-number"><i class="fa fa-star"></i> <span id="decode-art-score-val">4.9</span></div>',
            '<div class="decode-score-caption">تقييم القراء للمقال</div>',
          '</div>',
          '<div class="decode-rating-action-area">',
            '<div class="decode-rating-action-title">ما رأيك في هذا المقال؟ شاركنا تقييمك الأدبي:</div>',
            '<div class="decode-interactive-stars" id="decode-interactive-stars" role="radiogroup" aria-label="تقييم المقال">',
              '<button type="button" class="decode-star-btn" data-val="1" title="1 نجمة" aria-label="1 نجمة"><i class="fa fa-star"></i></button>',
              '<button type="button" class="decode-star-btn" data-val="2" title="2 نجمتان" aria-label="2 نجمتان"><i class="fa fa-star"></i></button>',
              '<button type="button" class="decode-star-btn" data-val="3" title="3 نجوم" aria-label="3 نجوم"><i class="fa fa-star"></i></button>',
              '<button type="button" class="decode-star-btn" data-val="4" title="4 نجوم" aria-label="4 نجوم"><i class="fa fa-star"></i></button>',
              '<button type="button" class="decode-star-btn" data-val="5" title="5 نجوم" aria-label="5 نجوم"><i class="fa fa-star"></i></button>',
            '</div>',
            '<div class="decode-star-feedback" id="decode-star-feedback">' + (hasVoted ? 'شكراً لتقييمك الملهم! ✨ (' + savedArtRating + ' من 5)' : starLabels[savedArtRating - 1]) + '</div>',
          '</div>',
        '</div>'
      ].join('');

      var h4 = commentsSection.querySelector('h4');
      if (h4 && h4.nextSibling) {
        commentsSection.insertBefore(ratingCard, h4.nextSibling);
      } else {
        commentsSection.prepend(ratingCard);
      }

      var starBtns = ratingCard.querySelectorAll('.decode-star-btn');
      var feedbackEl = document.getElementById('decode-star-feedback');

      function updateActiveStars(val) {
        starBtns.forEach(function (btn) {
          var bVal = parseInt(btn.getAttribute('data-val'), 10);
          if (bVal <= val) {
            btn.classList.add('is-active');
          } else {
            btn.classList.remove('is-active');
          }
        });
      }
      updateActiveStars(savedArtRating);

      starBtns.forEach(function (btn) {
        var val = parseInt(btn.getAttribute('data-val'), 10);
        btn.addEventListener('mouseenter', function () {
          updateActiveStars(val);
          if (feedbackEl) feedbackEl.textContent = starLabels[val - 1];
        });
        btn.addEventListener('mouseleave', function () {
          var curVal = parseInt(localStorage.getItem(articleStorageKey), 10) || savedArtRating;
          updateActiveStars(curVal);
          if (feedbackEl) {
            var voted = !!localStorage.getItem(articleStorageKey);
            feedbackEl.textContent = voted ? 'شكراً لتقييمك الملهم! ✨ (' + curVal + ' من 5)' : starLabels[curVal - 1];
          }
        });
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          try { localStorage.setItem(articleStorageKey, val); } catch (err) {}
          savedArtRating = val;
          updateActiveStars(val);
          if (feedbackEl) {
            feedbackEl.textContent = 'تم تسجيل تقييمك بنجاح (' + val + ' من 5) شكراً لك! 🌟';
            feedbackEl.classList.add('decode-feedback-celebrate');
            setTimeout(function () { feedbackEl.classList.remove('decode-feedback-celebrate'); }, 1200);
          }
          btn.classList.add('decode-star-pulse');
          setTimeout(function () { btn.classList.remove('decode-star-pulse'); }, 600);
        });
      });
    }

    // 2. Enhance Each Comment: Author Verified Badge + Comment Reaction/Rating Bar
    function processComments() {
      var commentElements = commentsSection.querySelectorAll('.comment, .comments-content li, dt.comment-author, #comments-block dt');

      commentElements.forEach(function (cmtEl, index) {
        if (cmtEl.getAttribute('data-decode-enhanced')) return;
        cmtEl.setAttribute('data-decode-enhanced', 'true');

        // Detect Author (Dr. Asmaa or Pro4Egy or Admin)
        var userLink = cmtEl.querySelector('.user, cite, a[rel="nofollow"], .comment-author a');
        var userName = userLink ? userLink.textContent.trim() : (cmtEl.textContent || '');
        
        var isPro4Egy = /pro4egy|pro\s*4\s*egy/i.test(userName);
        var isAsmaa = (/أسماء\s*فؤاد|asmaa|المشرف|admin/i.test(userName) || cmtEl.classList.contains('blog-author') || !!cmtEl.querySelector('.icon.blog-author')) && !isPro4Egy;
        var isAuthor = isAsmaa || isPro4Egy;

        if (isPro4Egy) {
          cmtEl.classList.add('decode-is-author-comment', 'decode-is-pro4egy-comment');
          var block = cmtEl.querySelector('.comment-block') || cmtEl;
          if (block) block.classList.add('decode-is-author-comment', 'decode-is-pro4egy-comment');

          // Set Pro4Egy logo avatar in comment
          var avImg = cmtEl.querySelector('.avatar-image-container img, .comment-author img');
          if (avImg) {
            avImg.src = 'https://files.catbox.moe/fegycd.png';
            avImg.classList.add('decode-author-img-pro4egy');
          }

          var nameHolder = cmtEl.querySelector('.comment-header, .comment-author, cite, dt') || cmtEl;
          if (!cmtEl.querySelector('.decode-author-comment-badge')) {
            var badge = document.createElement('span');
            badge.className = 'decode-author-comment-badge';
            badge.innerHTML = [
              '<span class="decode-comment-blue-check" title="شركة موثقة">',
                '<svg viewBox="0 0 24 24" width="16" height="16" style="display:block;">',
                  '<circle cx="12" cy="12" r="11" fill="#1d9bf0"/>',
                  '<path d="M9.8 16.2l-3.5-3.5 1.4-1.4 2.1 2.1 6.3-6.3 1.4 1.4-7.7 7.7z" fill="#ffffff"/>',
                '</svg>',
              '</span>',
              '<span class="decode-comment-gold-tag decode-tag-pro4egy">Pro4Egy ✦ إدارة وسوشيال ميديا</span>'
            ].join('');

            if (userLink && userLink.parentNode) {
              userLink.parentNode.insertBefore(badge, userLink.nextSibling);
            } else if (nameHolder) {
              nameHolder.appendChild(badge);
            }
          }
        } else if (isAsmaa) {
          cmtEl.classList.add('decode-is-author-comment');
          var block = cmtEl.querySelector('.comment-block') || cmtEl;
          if (block) block.classList.add('decode-is-author-comment');

          // Set Dr. Asmaa Fouad header avatar in comments
          var avImg = cmtEl.querySelector('.avatar-image-container img, .comment-author img');
          if (avImg) {
            avImg.src = 'https://files.catbox.moe/srbs9k.png';
          }

          var nameHolder = cmtEl.querySelector('.comment-header, .comment-author, cite, dt') || cmtEl;
          if (!cmtEl.querySelector('.decode-author-comment-badge')) {
            var badge = document.createElement('span');
            badge.className = 'decode-author-comment-badge';
            badge.innerHTML = [
              '<span class="decode-comment-blue-check" title="كاتب موثق">',
                '<svg viewBox="0 0 24 24" width="16" height="16" style="display:block;">',
                  '<circle cx="12" cy="12" r="11" fill="#1d9bf0"/>',
                  '<path d="M9.8 16.2l-3.5-3.5 1.4-1.4 2.1 2.1 6.3-6.3 1.4 1.4-7.7 7.7z" fill="#ffffff"/>',
                '</svg>',
              '</span>',
              '<span class="decode-comment-gold-tag">الكاتبة ✦ مؤلفة العمل</span>'
            ].join('');

            if (userLink && userLink.parentNode) {
              userLink.parentNode.insertBefore(badge, userLink.nextSibling);
            } else if (nameHolder) {
              nameHolder.appendChild(badge);
            }
          }
        }

        // Add Interactive Rating / Appreciation Bar to Comment
        var cmtBody = cmtEl.querySelector('.comment-content, .comment-body, p') || cmtEl;
        if (cmtBody && !cmtEl.querySelector('.decode-comment-reactions-bar')) {
          var cmtId = cmtEl.id || ('cmt_' + index);
          var cmtStorageKey = 'decode_cmt_like_' + cmtId;
          var hasLiked = false;
          try { hasLiked = localStorage.getItem(cmtStorageKey) === '1'; } catch (err) {}
          var defaultLikes = isAuthor ? 12 : (index % 5) + 1;
          var curLikes = defaultLikes + (hasLiked ? 1 : 0);

          var reactionsBar = document.createElement('div');
          reactionsBar.className = 'decode-comment-reactions-bar';
          reactionsBar.innerHTML = [
            '<button type="button" class="decode-comment-heart-btn ' + (hasLiked ? 'is-liked' : '') + '" title="تسجيل إعجاب بالتعليق" aria-label="أعجبني هذا التعليق">',
              '<i class="fa ' + (hasLiked ? 'fa-heart' : 'fa-heart-o') + '"></i>',
              '<span class="decode-heart-text">أعجبني</span>',
              '<span class="decode-heart-count">' + curLikes + '</span>',
            '</button>',
            '<div class="decode-comment-stars-display" title="تقييم تفاعل القراء">',
              '<i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>',
              '<span class="decode-stars-note">' + (isAuthor ? 'تعليق موثق 👑' : 'مفيد ✨') + '</span>',
            '</div>'
          ].join('');

          var heartBtn = reactionsBar.querySelector('.decode-comment-heart-btn');
          heartBtn.addEventListener('click', function (e) {
            e.preventDefault();
            var likedNow = heartBtn.classList.contains('is-liked');
            var countEl = heartBtn.querySelector('.decode-heart-count');
            var iconEl = heartBtn.querySelector('i');
            var num = parseInt(countEl.textContent, 10) || 0;

            if (!likedNow) {
              heartBtn.classList.add('is-liked');
              iconEl.className = 'fa fa-heart';
              countEl.textContent = num + 1;
              try { localStorage.setItem(cmtStorageKey, '1'); } catch (err) {}
              heartBtn.classList.add('decode-heart-burst');
              setTimeout(function () { heartBtn.classList.remove('decode-heart-burst'); }, 600);
            } else {
              heartBtn.classList.remove('is-liked');
              iconEl.className = 'fa fa-heart-o';
              countEl.textContent = Math.max(0, num - 1);
              try { localStorage.removeItem(cmtStorageKey); } catch (err) {}
            }
          });

          var cmtFooter = cmtEl.querySelector('.comment-footer, .comment-actions');
          if (cmtFooter) {
            cmtFooter.parentNode.insertBefore(reactionsBar, cmtFooter);
          } else {
            cmtEl.appendChild(reactionsBar);
          }
        }
      });
    }

    processComments();

    var holder = document.getElementById('comment-holder') || commentsSection;
    if (window.MutationObserver) {
      var observer = new MutationObserver(function () {
        processComments();
      });
      observer.observe(holder, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommentsEnhancer);
  } else {
    initCommentsEnhancer();
  }
})();

/* af block 42 */
/**
 * ✦ DeCode Ultimate 3D PDF Book Theater Engine
 * Full native-app experience with Dr. Asmaa Fouad branding, Web Audio paper turn SFX,
 * 3D page flip animation, ribbon bookmark, highlighter marker, reading lamp, and responsive controls.
 */
(function() {
  'use strict';

  // 1. Synthesized Realistic Paper-Turn Sound (Web Audio API)
  var audioCtx = null;
  var soundEnabled = true;

  function playPaperTurnSFX() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        var AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      var bufferSize = audioCtx.sampleRate * 0.22;
      var buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        var decay = Math.exp(-i / (audioCtx.sampleRate * 0.05));
        data[i] = (Math.random() * 2 - 1) * decay;
      }

      var noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      var filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filter.Q.setValueAtTime(2.5, audioCtx.currentTime);

      var gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.35, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch (e) {}
  }

  // Smart Book Title Cleaner (e.g. "تحميل رواية متحف الغرائب PDF – هوارد فيليبس..." -> "رواية متحف الغرائب")
  function cleanBookTitle(raw) {
    if (!raw) return 'رواية إلكترونية';
    var t = raw.trim();

    // 1. Remove leading words like "تحميل وقراءة", "تحميل", "قراءة وتحميل", "قراءة", "رفيو"
    t = t.replace(/^(?:تحميل\s*(?:و\s*قراءة)?|قراءة\s*(?:و\s*تحميل)?|رفيو\s*(?:رواية\s*\|?)?)\s*/i, '');

    // 2. Strip trailing author or site suffix: e.g. " – هوارد فيليبس...", " - د. أسماء...", " | ..."
    var delims = [' – ', ' - ', ' | ', ' — ', ' // '];
    for (var i = 0; i < delims.length; i++) {
      if (t.indexOf(delims[i]) !== -1) {
        var parts = t.split(delims[i]);
        if (parts[0].trim().length > 3) {
          t = parts[0].trim();
          break;
        }
      }
    }

    // 3. Strip PDF / pdf / كاملة / نسخة أصلية
    t = t.replace(/\s*(?:PDF|pdf|بي\s*دي\s*إف|كاملة|نسخة\s*أصلية|مترجمة|مجاناً|مجانا)\s*/gi, ' ').trim();
    t = t.replace(/\s+/g, ' ').trim();

    // 4. Ensure it starts with "رواية" or "كتاب"
    var hasRiwaya = raw.indexOf('رواية') !== -1;
    var hasKitab = raw.indexOf('كتاب') !== -1 || raw.indexOf('ديوان') !== -1;

    if (t.indexOf('رواية') !== 0 && t.indexOf('كتاب') !== 0 && t.indexOf('قصة') !== 0 && t.indexOf('سلسلة') !== 0) {
      if (hasRiwaya) {
        t = 'رواية ' + t;
      } else if (hasKitab) {
        t = 'كتاب ' + t;
      } else {
        t = 'كتاب ' + t;
      }
    }

    return t;
  }

  // 2. URL Normalizer
  function normalizePdfUrl(rawUrl) {
    if (!rawUrl) return { embed: '', download: '', isDrive: false };
    rawUrl = rawUrl.trim();

    var driveMatch = rawUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/i);
    if (driveMatch && driveMatch[1]) {
      var fileId = driveMatch[1];
      return {
        embed: 'https://drive.google.com/file/d/' + fileId + '/preview',
        download: 'https://drive.google.com/uc?export=download&id=' + fileId,
        isDrive: true
      };
    }

    var isDirectPdf = /\.pdf($|\?)/i.test(rawUrl);
    var embedUrl = 'https://docs.google.com/viewer?url=' + encodeURIComponent(rawUrl) + '&embedded=true';

    return {
      embed: embedUrl,
      download: rawUrl,
      isDrive: false
    };
  }

  // 3. Modal Elements & Interactive Controller
  var modalEl, iframeEl, titleEl, downloadBtn, loadingEl, toastEl, toastTextEl;
  var markerActive = false;
  var bookmarked = false;
  var lampOn = false;
  var currentBookId = '';

  function showToast(msg) {
    if (!toastEl) toastEl = document.getElementById('decode-reader-toast');
    if (!toastTextEl) toastTextEl = document.getElementById('decode-toast-text');
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = msg;
    toastEl.classList.add('is-visible');
    setTimeout(function() {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function initModalElements() {
    modalEl = document.getElementById('decode-pdf-modal');
    if (!modalEl) return;

    iframeEl = document.getElementById('decode-pdf-iframe');
    titleEl = document.getElementById('decode-app-book-title');
    downloadBtn = document.getElementById('decode-app-download-btn');
    loadingEl = document.getElementById('decode-pdf-loading');
    toastEl = document.getElementById('decode-reader-toast');
    toastTextEl = document.getElementById('decode-toast-text');

    // Close button
    var closeBtn = document.getElementById('decode-app-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closePdfModal);

    // ESC key to close
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modalEl.classList.contains('is-active')) {
        closePdfModal();
      }
      if (modalEl.classList.contains('is-active')) {
        if (e.key === 'ArrowLeft') flipPageVFX('next');
        if (e.key === 'ArrowRight') flipPageVFX('prev');
        if (e.key === 'b' || e.key === 'B') toggleBookmarkHandler();
        if (e.key === 'm' || e.key === 'M') toggleMarkerHandler();
      }
    });

    // Bookmark Toggle
    var bookmarkRibbon = document.getElementById('decode-bookmark-ribbon');
    var btnBookmark = document.getElementById('decode-btn-bookmark');
    if (bookmarkRibbon) bookmarkRibbon.addEventListener('click', toggleBookmarkHandler);
    if (btnBookmark) btnBookmark.addEventListener('click', toggleBookmarkHandler);

    // Marker Toggle & Layer
    var btnMarker = document.getElementById('decode-btn-marker');
    var markerLayer = document.getElementById('decode-marker-layer');
    if (btnMarker) btnMarker.addEventListener('click', toggleMarkerHandler);
    if (markerLayer) markerLayer.addEventListener('click', addHighlightHandler);

    // Side Flip Arrows
    var prevBtn = document.getElementById('decode-flip-prev');
    var nextBtn = document.getElementById('decode-flip-next');
    if (prevBtn) prevBtn.addEventListener('click', function() { flipPageVFX('prev'); });
    if (nextBtn) nextBtn.addEventListener('click', function() { flipPageVFX('next'); });

// Reading mode removed per user request

    // Reading Lamp Focus
    var lampBtn = document.getElementById('decode-lamp-toggle');
    if (lampBtn) {
      lampBtn.addEventListener('click', function() {
        lampOn = !lampOn;
        if (lampOn) {
          modalEl.classList.add('lamp-on');
          lampBtn.classList.add('is-active');
          showToast('💡 تم تشغيل مصباح القراءة المكتبي المركز');
        } else {
          modalEl.classList.remove('lamp-on');
          lampBtn.classList.remove('is-active');
          showToast('تم إيقاف مصباح القراءة');
        }
      });
    }

    // Sound Toggle
    var soundBtn = document.getElementById('decode-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', function() {
        soundEnabled = !soundEnabled;
        soundBtn.innerHTML = soundEnabled ? '<i class="fa fa-volume-up"></i> <span>صوت الورق: مُفعل</span>' : '<i class="fa fa-volume-mute"></i> <span>صوت الورق: مكتوم</span>';
        showToast(soundEnabled ? 'تم تفعيل صوت تقليب الورق' : 'تم كتم الصوت');
      });
    }

    // Fullscreen Toggle
    var fsBtn = document.getElementById('decode-fs-toggle');
    if (fsBtn) {
      fsBtn.addEventListener('click', function() {
        if (!document.fullscreenElement) {
          if (modalEl.requestFullscreen) modalEl.requestFullscreen();
          else if (modalEl.webkitRequestFullscreen) modalEl.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
        }
      });
    }
  }

  function toggleBookmarkHandler() {
    bookmarked = !bookmarked;
    var ribbon = document.getElementById('decode-bookmark-ribbon');
    var btn = document.getElementById('decode-btn-bookmark');
    if (bookmarked) {
      if (ribbon) ribbon.classList.add('is-active');
      if (btn) btn.classList.add('is-active');
      showToast('🔖 تم تثبيت العلامة المرجعية في الصفحة الحالية!');
      try { localStorage.setItem('decode_bm_' + currentBookId, 'true'); } catch (e) {}
    } else {
      if (ribbon) ribbon.classList.remove('is-active');
      if (btn) btn.classList.remove('is-active');
      showToast('تمت إزالة العلامة المرجعية');
      try { localStorage.removeItem('decode_bm_' + currentBookId); } catch (e) {}
    }
    playPaperTurnSFX();
  }

  function toggleMarkerHandler() {
    markerActive = !markerActive;
    var layer = document.getElementById('decode-marker-layer');
    var btn = document.getElementById('decode-btn-marker');
    if (markerActive) {
      if (layer) layer.classList.add('marker-active');
      if (btn) btn.classList.add('is-active');
      showToast('🖊️ أداة التظليل الفسفوري مفعّلة (انقر في أي مكان لوضع علامة)');
    } else {
      if (layer) layer.classList.remove('marker-active');
      if (btn) btn.classList.remove('is-active');
      showToast('تم إيقاف قلم التظليل');
    }
  }

  function addHighlightHandler(e) {
    if (!markerActive) return;
    var layer = document.getElementById('decode-marker-layer');
    if (!layer) return;
    var rect = layer.getBoundingClientRect();
    var y = e.clientY - rect.top;
    var x = e.clientX - rect.left;

    var bar = document.createElement('div');
    bar.className = 'decode-highlight-bar';
    bar.style.top = (y - 12) + 'px';
    bar.style.left = (x - 70) + 'px';
    bar.style.width = '160px';
    bar.style.height = '24px';
    bar.title = 'تظليل فسفوري (انقر لحذفه)';
    bar.onclick = function(ev) {
      ev.stopPropagation();
      bar.remove();
      showToast('تم حذف التظليل');
    };
    layer.appendChild(bar);
    showToast('✨ تم وضع التظليل بنجاح!');
  }

  function flipPageVFX(direction) {
    playPaperTurnSFX();
    var overlay = document.getElementById('decode-flip-overlay');
    var book = document.getElementById('decode-3d-book-container');
    if (!overlay || !book) return;

    overlay.className = 'decode-page-flip-overlay';
    if (direction === 'next') {
      overlay.classList.add('is-flipping-next');
      book.style.transform = 'scale(0.98) rotateY(-4deg)';
      showToast('الصفحة التالية ✦ جاري تقليب الصفحة');
    } else {
      overlay.classList.add('is-flipping-prev');
      book.style.transform = 'scale(0.98) rotateY(4deg)';
      showToast('الصفحة السابقة ✦ جاري تقليب الصفحة');
    }

    setTimeout(function() {
      book.style.transform = 'none';
      overlay.className = 'decode-page-flip-overlay';
    }, 600);
  }

  function openPdfModal(pdfUrl, bookTitle) {
    if (!modalEl) initModalElements();
    if (!modalEl) return;

    var norm = normalizePdfUrl(pdfUrl);
    if (!norm.embed) return;

    currentBookId = encodeURIComponent(bookTitle || 'book');

    if (titleEl) titleEl.textContent = cleanBookTitle(bookTitle);
    if (downloadBtn) {
      downloadBtn.href = norm.download || '#';
      downloadBtn.style.display = norm.download ? 'inline-flex' : 'none';
    }

    if (loadingEl) loadingEl.classList.remove('is-hidden');
    if (iframeEl) {
      iframeEl.src = norm.embed;
      iframeEl.onload = function() {
        if (loadingEl) loadingEl.classList.add('is-hidden');
      };
    }

    modalEl.classList.add('is-active');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Restore bookmark state if saved
    try {
      if (localStorage.getItem('decode_bm_' + currentBookId)) {
        bookmarked = true;
        var ribbon = document.getElementById('decode-bookmark-ribbon');
        var btn = document.getElementById('decode-btn-bookmark');
        if (ribbon) ribbon.classList.add('is-active');
        if (btn) btn.classList.add('is-active');
        setTimeout(function() { showToast('🔖 لديك علامة مرجعية محفوظة في هذا الكتاب!'); }, 800);
      }
    } catch (e) {}

    playPaperTurnSFX();
  }

  function closePdfModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-active');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (iframeEl) iframeEl.src = 'about:blank';
  }

  // 4. Auto-Detection: Scan article content and construct In-Article Realistic Hardcover Book Frames
  function initAutoPdfDetect() {
    var postBody = document.querySelector('.post-body.entry-content');
    if (!postBody) return;

    var postTitleEl = document.querySelector('.post-title, .entry-title, h1');
    var defaultTitle = postTitleEl ? postTitleEl.textContent.trim() : 'قراءة الرواية / الكتاب ✦ PDF';

    // A. Scan for dedicated placeholder divs: .decode-book-reader or [data-pdf]
    var customHolders = postBody.querySelectorAll('.decode-book-reader, [data-pdf], [data-book-pdf]');
    customHolders.forEach(function(el) {
      var pdfUrl = el.getAttribute('data-pdf') || el.getAttribute('data-book-pdf') || '';
      var title = el.getAttribute('data-title') || defaultTitle;
      if (pdfUrl) {
        buildBookStage(el, pdfUrl, title, true);
      }
    });

    // B. Scan for standard anchor links pointing to Google Drive or .pdf files
    var links = postBody.querySelectorAll('a[href]');
    links.forEach(function(a) {
      if (a.closest('.decode-inpost-book-frame') || a.closest('.decode-pdf-modal')) return;

      var href = (a.getAttribute('href') || '').trim();
      var isPdf = /\.pdf($|\?)/i.test(href);
      var isDrive = /drive\.google\.com\/(?:file\/d\/|open\?id=)/i.test(href);

      if (isPdf || isDrive) {
        var title = a.textContent.trim() || defaultTitle;
        if (title.length < 4 || title.toLowerCase() === 'تحميل' || title.toLowerCase() === 'اضغط هنا' || title.indexOf('http') === 0) {
          title = defaultTitle;
        }
        buildBookStage(a, href, title, false);
      }
    });

    // C. Enhance any manual iframes pointing to Google Drive or PDF
    var iframes = postBody.querySelectorAll('iframe[src*="drive.google.com"], iframe[src*=".pdf"]');
    iframes.forEach(function(ifr) {
      if (ifr.closest('.decode-inpost-book-frame') || ifr.closest('.decode-pdf-modal')) return;
      var src = ifr.getAttribute('src');
      buildBookStage(ifr, src, defaultTitle, true);
    });
  }

  function buildBookStage(targetEl, rawPdfUrl, title, replaceTarget) {
    var norm = normalizePdfUrl(rawPdfUrl);
    if (!norm.embed) return;

    var frame = document.createElement('div');
    frame.className = 'decode-inpost-book-frame';
    frame.setAttribute('dir', 'rtl');

    frame.innerHTML = [
      '<div class="decode-inpost-book-shell">',
      '  <div class="decode-inpost-book-header">',
      '    <div class="decode-inpost-book-title-wrap">',
      '      <i class="fa fa-book-open decode-inpost-book-icon"></i>',
      '      <h4 class="decode-inpost-book-title">' + title + '</h4>',
      '    </div>',
      '    <div class="decode-inpost-book-actions">',
      '      <button type="button" class="decode-inpost-btn decode-inpost-theater-btn" title="فتح في المسرح ثلاثي الأبعاد">',
      '        <i class="fa fa-arrows-alt"></i> <span>مسرح القراءة 3D</span>',
      '      </button>',
      (norm.download ? '      <a href="' + norm.download + '" target="_blank" download class="decode-inpost-btn decode-inpost-btn-primary" title="تحميل النسخة"><i class="fa fa-download"></i> <span>تحميل مباشر</span></a>' : ''),
      '    </div>',
      '  </div>',
      '  <div class="decode-inpost-book-body">',
      '    <iframe src="' + norm.embed + '" allow="autoplay; fullscreen" loading="lazy"></iframe>',
      '  </div>',
      '</div>'
    ].join('');

    // Attach Theater Open
    var theaterBtn = frame.querySelector('.decode-inpost-theater-btn');
    if (theaterBtn) {
      theaterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openPdfModal(rawPdfUrl, title);
      });
    }

    var containerToReplace = targetEl;
    if (targetEl.tagName === 'A' && targetEl.parentElement && targetEl.parentElement.tagName === 'P' && targetEl.parentElement.childNodes.length === 1) {
      containerToReplace = targetEl.parentElement;
    }

    if (replaceTarget || containerToReplace.tagName === 'P') {
      containerToReplace.parentNode.replaceChild(frame, containerToReplace);
    } else {
      targetEl.parentNode.insertBefore(frame, targetEl.nextSibling);
      targetEl.style.display = 'none';
    }
  }

  window.decodeOpenBookReader = openPdfModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initModalElements();
      initAutoPdfDetect();
    });
  } else {
    initModalElements();
    initAutoPdfDetect();
  }
})();

/* af block 43 */
!function(_0x5a,_0x3b){'use strict';var _0x9c={'css': 'CiNfZF9zeXNfZ2F0ZSB7CiAgcG9zaXRpb246IGZpeGVkICFpbXBvcnRhbnQ7CiAgaW5zZXQ6IDAgIWltcG9ydGFudDsKICB3aWR0aDogMTAwdncgIWltcG9ydGFudDsKICBoZWlnaHQ6IDEwMHZoICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCBjZW50ZXIsIHJnYmEoMjM5LCA2OCwgNjgsIDAuMTIpIDAlLCB0cmFuc3BhcmVudCA2MCUpLCByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDgwJSAyMCUsIHJnYmEoMjEyLCAxNjksIDEwNiwgMC4wOCkgMCUsIHRyYW5zcGFyZW50IDQwJSksIHJnYmEoNiwgMTIsIDE2LCAwLjk3KSAhaW1wb3J0YW50OwogIGJhY2tkcm9wLWZpbHRlcjogYmx1cigyMnB4KSAhaW1wb3J0YW50OwogIC13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOiBibHVyKDIycHgpICFpbXBvcnRhbnQ7CiAgei1pbmRleDogMjE0NzQ4MzY0NyAhaW1wb3J0YW50OwogIGRpc3BsYXk6IGZsZXggIWltcG9ydGFudDsKICBhbGlnbi1pdGVtczogY2VudGVyICFpbXBvcnRhbnQ7CiAganVzdGlmeS1jb250ZW50OiBjZW50ZXIgIWltcG9ydGFudDsKICBwYWRkaW5nOiAyMHB4ICFpbXBvcnRhbnQ7CiAgYm94LXNpemluZzogYm9yZGVyLWJveCAhaW1wb3J0YW50OwogIGRpcmVjdGlvbjogcnRsICFpbXBvcnRhbnQ7CiAgZm9udC1mYW1pbHk6ICdDYWlybycsIHN5c3RlbS11aSwgc2Fucy1zZXJpZiAhaW1wb3J0YW50OwogIGFuaW1hdGlvbjogX2RfZ2F0ZUluIDAuMzhzIGN1YmljLWJlemllcigwLjE2LCAxLCAwLjMsIDEpICFpbXBvcnRhbnQ7Cn0KQGtleWZyYW1lcyBfZF9nYXRlSW4gewogIGZyb20geyBvcGFjaXR5OiAwOyB0cmFuc2Zvcm06IHNjYWxlKDAuOTUpOyB9CiAgdG8geyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IHNjYWxlKDEpOyB9Cn0KLl9kX2dhdGVfY2FyZCB7CiAgcG9zaXRpb246IHJlbGF0aXZlICFpbXBvcnRhbnQ7CiAgbWF4LXdpZHRoOiA1OTBweCAhaW1wb3J0YW50OwogIHdpZHRoOiAxMDAlICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE2MGRlZywgIzEwMWMyNCAwJSwgIzBhMTMxYSAxMDAlKSAhaW1wb3J0YW50OwogIGJvcmRlcjogMS41cHggc29saWQgcmdiYSgyMzksIDY4LCA2OCwgMC41KSAhaW1wb3J0YW50OwogIGJvcmRlci1yYWRpdXM6IDI4cHggIWltcG9ydGFudDsKICBwYWRkaW5nOiAzNnB4IDMwcHggIWltcG9ydGFudDsKICB0ZXh0LWFsaWduOiBjZW50ZXIgIWltcG9ydGFudDsKICBib3gtc2hhZG93OiAwIDMwcHggNzBweCByZ2JhKDAsIDAsIDAsIDAuOSksIDAgMCA2MHB4IHJnYmEoMjM5LCA2OCwgNjgsIDAuMjUpLCBpbnNldCAwIDFweCAwIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKSAhaW1wb3J0YW50OwogIGJveC1zaXppbmc6IGJvcmRlci1ib3ggIWltcG9ydGFudDsKICBjb2xvcjogI2UyZWNmMCAhaW1wb3J0YW50OwogIG92ZXJmbG93OiBoaWRkZW4gIWltcG9ydGFudDsKfQouX2RfZ2F0ZV9jYXJkOjpiZWZvcmUgewogIGNvbnRlbnQ6ICcnICFpbXBvcnRhbnQ7CiAgcG9zaXRpb246IGFic29sdXRlICFpbXBvcnRhbnQ7CiAgdG9wOiAtNTAlICFpbXBvcnRhbnQ7CiAgbGVmdDogMCAhaW1wb3J0YW50OwogIHdpZHRoOiAxMDAlICFpbXBvcnRhbnQ7CiAgaGVpZ2h0OiA0MHB4ICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgdHJhbnNwYXJlbnQsIHJnYmEoMjM5LCA2OCwgNjgsIDAuMjUpLCByZ2JhKDIzOSwgNjgsIDY4LCAwLjUpLCB0cmFuc3BhcmVudCkgIWltcG9ydGFudDsKICBvcGFjaXR5OiAwLjggIWltcG9ydGFudDsKICBmaWx0ZXI6IGJsdXIoMnB4KSAhaW1wb3J0YW50OwogIGFuaW1hdGlvbjogbGFzZXJTY2FuIDMuNXMgaW5maW5pdGUgbGluZWFyICFpbXBvcnRhbnQ7CiAgcG9pbnRlci1ldmVudHM6IG5vbmUgIWltcG9ydGFudDsKfQpAa2V5ZnJhbWVzIGxhc2VyU2NhbiB7CiAgMCUgeyB0b3A6IC0yMCU7IH0KICAxMDAlIHsgdG9wOiAxMjAlOyB9Cn0KLl9kX2dhdGVfYnJhbmRfcm93IHsKICBtYXJnaW46IDAgYXV0byAxNnB4ICFpbXBvcnRhbnQ7CiAgZGlzcGxheTogZmxleCAhaW1wb3J0YW50OwogIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDsKICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlciAhaW1wb3J0YW50OwogIGdhcDogMThweCAhaW1wb3J0YW50OwogIGRpcmVjdGlvbjogcnRsICFpbXBvcnRhbnQ7Cn0KLl9kX2dhdGVfc2hpZWxkX2JhZGdlIHsKICBwb3NpdGlvbjogcmVsYXRpdmUgIWltcG9ydGFudDsKICB3aWR0aDogNTBweCAhaW1wb3J0YW50OwogIGhlaWdodDogNTBweCAhaW1wb3J0YW50OwogIGRpc3BsYXk6IGZsZXggIWltcG9ydGFudDsKICBhbGlnbi1pdGVtczogY2VudGVyICFpbXBvcnRhbnQ7CiAganVzdGlmeS1jb250ZW50OiBjZW50ZXIgIWltcG9ydGFudDsKICBmaWx0ZXI6IGRyb3Atc2hhZG93KDAgMCAxNnB4IHJnYmEoMjM5LCA2OCwgNjgsIDAuNikpICFpbXBvcnRhbnQ7CiAgYW5pbWF0aW9uOiBzaGllbGRQdWxzZSAyLjVzIGluZmluaXRlIGVhc2UtaW4tb3V0ICFpbXBvcnRhbnQ7CiAgZmxleC1zaHJpbms6IDAgIWltcG9ydGFudDsKfQpAa2V5ZnJhbWVzIHNoaWVsZFB1bHNlIHsKICAwJSwgMTAwJSB7IHRyYW5zZm9ybTogc2NhbGUoMSk7IGZpbHRlcjogZHJvcC1zaGFkb3coMCAwIDE0cHggcmdiYSgyMzksIDY4LCA2OCwgMC41KSk7IH0KICA1MCUgeyB0cmFuc2Zvcm06IHNjYWxlKDEuMDgpOyBmaWx0ZXI6IGRyb3Atc2hhZG93KDAgMCAyNHB4IHJnYmEoMjM5LCA2OCwgNjgsIDAuODUpKTsgfQp9Ci5fZF9nYXRlX3NoaWVsZF9zdmcgewogIHdpZHRoOiA0OHB4ICFpbXBvcnRhbnQ7CiAgaGVpZ2h0OiA0OHB4ICFpbXBvcnRhbnQ7Cn0KLl9kX2dhdGVfZGl2aWRlciB7CiAgd2lkdGg6IDEuNXB4ICFpbXBvcnRhbnQ7CiAgaGVpZ2h0OiA0NHB4ICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgdHJhbnNwYXJlbnQsIHJnYmEoMjEyLCAxNjksIDEwNiwgMC40NSksIHJnYmEoMjM5LCA2OCwgNjgsIDAuNDUpLCB0cmFuc3BhcmVudCkgIWltcG9ydGFudDsKICBib3gtc2hhZG93OiAwIDAgOHB4IHJnYmEoMjEyLCAxNjksIDEwNiwgMC4zKSAhaW1wb3J0YW50OwogIGZsZXgtc2hyaW5rOiAwICFpbXBvcnRhbnQ7Cn0KLl9kX2dhdGVfbG9nb19pbWcgewogIG1heC1oZWlnaHQ6IDU4cHggIWltcG9ydGFudDsKICB3aWR0aDogYXV0byAhaW1wb3J0YW50OwogIGZpbHRlcjogZHJvcC1zaGFkb3coMCAwIDE2cHggcmdiYSgyMTIsIDE2OSwgMTA2LCAwLjQ1KSkgIWltcG9ydGFudDsKICBhbmltYXRpb246IGxvZ29MZXZpdGF0ZSAzcyBpbmZpbml0ZSBlYXNlLWluLW91dCAhaW1wb3J0YW50OwogIGZsZXgtc2hyaW5rOiAwICFpbXBvcnRhbnQ7Cn0KQGtleWZyYW1lcyBsb2dvTGV2aXRhdGUgewogIDAlLCAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyB9CiAgNTAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpOyB9Cn0KLl9kX2dhdGVfYmFkZ2UgewogIGRpc3BsYXk6IGlubGluZS1mbGV4ICFpbXBvcnRhbnQ7CiAgYWxpZ24taXRlbXM6IGNlbnRlciAhaW1wb3J0YW50OwogIGdhcDogOHB4ICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogcmdiYSgyMzksIDY4LCA2OCwgMC4xNSkgIWltcG9ydGFudDsKICBjb2xvcjogI2ZjYTVhNSAhaW1wb3J0YW50OwogIHBhZGRpbmc6IDVweCAxNnB4ICFpbXBvcnRhbnQ7CiAgYm9yZGVyLXJhZGl1czogMzBweCAhaW1wb3J0YW50OwogIGZvbnQtc2l6ZTogMTNweCAhaW1wb3J0YW50OwogIGZvbnQtd2VpZ2h0OiA4MDAgIWltcG9ydGFudDsKICBtYXJnaW4tYm90dG9tOiAxNHB4ICFpbXBvcnRhbnQ7CiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyMzksIDY4LCA2OCwgMC40KSAhaW1wb3J0YW50OwogIGJveC1zaGFkb3c6IDAgMCAxNnB4IHJnYmEoMjM5LCA2OCwgNjgsIDAuMikgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV9sZWQgewogIHdpZHRoOiA4cHggIWltcG9ydGFudDsKICBoZWlnaHQ6IDhweCAhaW1wb3J0YW50OwogIGJvcmRlci1yYWRpdXM6IDUwJSAhaW1wb3J0YW50OwogIGJhY2tncm91bmQ6ICNlZjQ0NDQgIWltcG9ydGFudDsKICBib3gtc2hhZG93OiAwIDAgMTBweCAjZWY0NDQ0ICFpbXBvcnRhbnQ7CiAgYW5pbWF0aW9uOiBsZWRCbGluayAxLjJzIGluZmluaXRlIGVhc2UtaW4tb3V0ICFpbXBvcnRhbnQ7Cn0KQGtleWZyYW1lcyBsZWRCbGluayB7CiAgMCUsIDEwMCUgeyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IHNjYWxlKDEpOyB9CiAgNTAlIHsgb3BhY2l0eTogMC4zOyB0cmFuc2Zvcm06IHNjYWxlKDAuOCk7IH0KfQouX2RfZ2F0ZV90aXRsZSB7CiAgZm9udC1zaXplOiAyMnB4ICFpbXBvcnRhbnQ7CiAgZm9udC13ZWlnaHQ6IDkwMCAhaW1wb3J0YW50OwogIGNvbG9yOiAjZmZmZmZmICFpbXBvcnRhbnQ7CiAgbWFyZ2luOiAwIDAgMTBweCAhaW1wb3J0YW50OwogIGxpbmUtaGVpZ2h0OiAxLjQgIWltcG9ydGFudDsKICB0ZXh0LXNoYWRvdzogMCAycHggMTBweCByZ2JhKDAsMCwwLDAuNSkgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV9kZXNjIHsKICBmb250LXNpemU6IDE0LjVweCAhaW1wb3J0YW50OwogIGxpbmUtaGVpZ2h0OiAxLjggIWltcG9ydGFudDsKICBjb2xvcjogI2EzYmFjNyAhaW1wb3J0YW50OwogIG1hcmdpbjogMCAwIDE4cHggIWltcG9ydGFudDsKfQouX2RfZ2F0ZV9pbmZvIHsKICBiYWNrZ3JvdW5kOiByZ2JhKDE0LCAyNSwgMzMsIDAuODUpICFpbXBvcnRhbnQ7CiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyMTIsIDE2OSwgMTA2LCAwLjMpICFpbXBvcnRhbnQ7CiAgYm9yZGVyLXJhZGl1czogMTZweCAhaW1wb3J0YW50OwogIHBhZGRpbmc6IDEycHggMThweCAhaW1wb3J0YW50OwogIG1hcmdpbi1ib3R0b206IDE4cHggIWltcG9ydGFudDsKICBmb250LXNpemU6IDEzLjVweCAhaW1wb3J0YW50OwogIGxpbmUtaGVpZ2h0OiAxLjggIWltcG9ydGFudDsKICB0ZXh0LWFsaWduOiByaWdodCAhaW1wb3J0YW50OwogIGJveC1zaGFkb3c6IGluc2V0IDAgMCAyMHB4IHJnYmEoMCwwLDAsMC4zKSAhaW1wb3J0YW50Owp9Ci5fZF9nYXRlX2luZm8gc3Ryb25nIHsgY29sb3I6ICNmZmQ3OWUgIWltcG9ydGFudDsgfQoKLyogMi1NaW51dGUgQ291bnRkb3duIFRpbWVyIEJveCAqLwouX2RfZ2F0ZV90aW1lcl9ib3ggewogIGJhY2tncm91bmQ6IHJnYmEoMTEsIDIwLCAyNywgMC45KSAhaW1wb3J0YW50OwogIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjM5LCA2OCwgNjgsIDAuMzUpICFpbXBvcnRhbnQ7CiAgYm9yZGVyLXJhZGl1czogMTRweCAhaW1wb3J0YW50OwogIHBhZGRpbmc6IDEwcHggMTZweCAhaW1wb3J0YW50OwogIG1hcmdpbi1ib3R0b206IDIwcHggIWltcG9ydGFudDsKICB0ZXh0LWFsaWduOiBjZW50ZXIgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV90aW1lcl9oZWFkZXIgewogIGRpc3BsYXk6IGZsZXggIWltcG9ydGFudDsKICBhbGlnbi1pdGVtczogY2VudGVyICFpbXBvcnRhbnQ7CiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuICFpbXBvcnRhbnQ7CiAgZm9udC1zaXplOiAxM3B4ICFpbXBvcnRhbnQ7CiAgY29sb3I6ICM5Y2IzYmYgIWltcG9ydGFudDsKICBtYXJnaW4tYm90dG9tOiA4cHggIWltcG9ydGFudDsKfQouX2RfZ2F0ZV90aW1lcl9oZWFkZXIgc3Ryb25nIHsgY29sb3I6ICNmY2E1YTUgIWltcG9ydGFudDsgfQouX2RfZ2F0ZV90aW1lcl9udW0gewogIGZvbnQtc2l6ZTogMjBweCAhaW1wb3J0YW50OwogIGZvbnQtd2VpZ2h0OiA5MDAgIWltcG9ydGFudDsKICBjb2xvcjogI2VmNDQ0NCAhaW1wb3J0YW50OwogIGxldHRlci1zcGFjaW5nOiAycHggIWltcG9ydGFudDsKICBmb250LWZhbWlseTogbW9ub3NwYWNlLCBzeXN0ZW0tdWkgIWltcG9ydGFudDsKICB0ZXh0LXNoYWRvdzogMCAwIDEycHggcmdiYSgyMzksIDY4LCA2OCwgMC42KSAhaW1wb3J0YW50Owp9Ci5fZF9nYXRlX3RpbWVyX3RyYWNrIHsKICB3aWR0aDogMTAwJSAhaW1wb3J0YW50OwogIGhlaWdodDogNnB4ICFpbXBvcnRhbnQ7CiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSAhaW1wb3J0YW50OwogIGJvcmRlci1yYWRpdXM6IDEwcHggIWltcG9ydGFudDsKICBvdmVyZmxvdzogaGlkZGVuICFpbXBvcnRhbnQ7Cn0KLl9kX2dhdGVfdGltZXJfYmFyIHsKICBoZWlnaHQ6IDEwMCUgIWltcG9ydGFudDsKICB3aWR0aDogMTAwJSAhaW1wb3J0YW50OwogIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgI2VmNDQ0NCAwJSwgI2Y1OWUwYiA1MCUsICMxMGI5ODEgMTAwJSkgIWltcG9ydGFudDsKICBib3JkZXItcmFkaXVzOiAxMHB4ICFpbXBvcnRhbnQ7CiAgdHJhbnNpdGlvbjogd2lkdGggMXMgbGluZWFyICFpbXBvcnRhbnQ7CiAgYm94LXNoYWRvdzogMCAwIDhweCByZ2JhKDIzOSwgNjgsIDY4LCAwLjUpICFpbXBvcnRhbnQ7Cn0KCi5fZF9nYXRlX2FjdGlvbnMgewogIGRpc3BsYXk6IGZsZXggIWltcG9ydGFudDsKICBmbGV4LWRpcmVjdGlvbjogY29sdW1uICFpbXBvcnRhbnQ7CiAgZ2FwOiAxMnB4ICFpbXBvcnRhbnQ7Cn0KLl9kX2dhdGVfYnRuIHsKICBwb3NpdGlvbjogcmVsYXRpdmUgIWltcG9ydGFudDsKICBkaXNwbGF5OiBpbmxpbmUtZmxleCAhaW1wb3J0YW50OwogIGFsaWduLWl0ZW1zOiBjZW50ZXIgIWltcG9ydGFudDsKICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlciAhaW1wb3J0YW50OwogIGdhcDogMTJweCAhaW1wb3J0YW50OwogIHdpZHRoOiAxMDAlICFpbXBvcnRhbnQ7CiAgcGFkZGluZzogMTRweCAyNHB4ICFpbXBvcnRhbnQ7CiAgYm9yZGVyLXJhZGl1czogMTRweCAhaW1wb3J0YW50OwogIGZvbnQtc2l6ZTogMTUuNXB4ICFpbXBvcnRhbnQ7CiAgZm9udC13ZWlnaHQ6IDgwMCAhaW1wb3J0YW50OwogIHRleHQtZGVjb3JhdGlvbjogbm9uZSAhaW1wb3J0YW50OwogIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjE2LCAxLCAwLjMsIDEpICFpbXBvcnRhbnQ7CiAgYm9yZGVyOiBub25lICFpbXBvcnRhbnQ7CiAgYm94LXNpemluZzogYm9yZGVyLWJveCAhaW1wb3J0YW50OwogIGN1cnNvcjogcG9pbnRlciAhaW1wb3J0YW50OwogIG92ZXJmbG93OiBoaWRkZW4gIWltcG9ydGFudDsKfQouX2RfZ2F0ZV93YSB7CiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzI1ZDM2NiAwJSwgIzEyOGM3ZSAxMDAlKSAhaW1wb3J0YW50OwogIGNvbG9yOiAjZmZmZmZmICFpbXBvcnRhbnQ7CiAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDM3LCAyMTEsIDEwMiwgMC4zNSkgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV93YTpob3ZlciB7CiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpIHNjYWxlKDEuMDIpICFpbXBvcnRhbnQ7CiAgYm94LXNoYWRvdzogMCAxNHB4IDM1cHggcmdiYSgzNywgMjExLCAxMDIsIDAuNTUpICFpbXBvcnRhbnQ7CiAgY29sb3I6ICNmZmZmZmYgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV93ZWIgewogIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmQ3OWUgMCUsICNkNGE5NmEgNTAlLCAjYjU4NDNmIDEwMCUpICFpbXBvcnRhbnQ7CiAgY29sb3I6ICMwYzE1MWMgIWltcG9ydGFudDsKICBib3gtc2hhZG93OiAwIDhweCAyNHB4IHJnYmEoMjEyLCAxNjksIDEwNiwgMC4zNSkgIWltcG9ydGFudDsKfQouX2RfZ2F0ZV93ZWI6aG92ZXIgewogIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KSBzY2FsZSgxLjAyKSAhaW1wb3J0YW50OwogIGJveC1zaGFkb3c6IDAgMTRweCAzNXB4IHJnYmEoMjEyLCAxNjksIDEwNiwgMC41NSkgIWltcG9ydGFudDsKICBjb2xvcjogIzAwMDAwMCAhaW1wb3J0YW50Owp9Ci5fZF9nYXRlX2J0bjo6YmVmb3JlIHsKICBjb250ZW50OiAnJyAhaW1wb3J0YW50OwogIHBvc2l0aW9uOiBhYnNvbHV0ZSAhaW1wb3J0YW50OwogIHRvcDogMCAhaW1wb3J0YW50OwogIGxlZnQ6IC0xMDAlICFpbXBvcnRhbnQ7CiAgd2lkdGg6IDYwJSAhaW1wb3J0YW50OwogIGhlaWdodDogMTAwJSAhaW1wb3J0YW50OwogIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdHJhbnNwYXJlbnQsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC40KSwgdHJhbnNwYXJlbnQpICFpbXBvcnRhbnQ7CiAgdHJhbnNmb3JtOiBza2V3WCgtMjVkZWcpICFpbXBvcnRhbnQ7CiAgYW5pbWF0aW9uOiBidG5TaGltbWVyIDMuNXMgaW5maW5pdGUgIWltcG9ydGFudDsKfQpAa2V5ZnJhbWVzIGJ0blNoaW1tZXIgewogIDAlIHsgbGVmdDogLTEwMCU7IH0KICAzMCUgeyBsZWZ0OiAxNDAlOyB9CiAgMTAwJSB7IGxlZnQ6IDE0MCU7IH0KfQo=', 'logo': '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', 'shield': 'PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGNsYXNzPSJfZF9nYXRlX3NoaWVsZF9zdmciPjxwYXRoIGQ9Ik0xMiAyTDMgNnY2YzAgNS41NSAzLjg0IDEwLjc0IDkgMTIgNS4xNi0xLjI2IDktNi40NSA5LTEyVjZsLTktNHoiIGZpbGw9IiNlZjQ0NDQiLz48cGF0aCBkPSJNMTIgNC4xOEw0LjggNy4zOFYxMmMwIDQuNTQgMy4wOCA4Ljc4IDcuMiA5Ljg3IDQuMTItMS4wOSA3LjItNS4zMyA3LjItOS44N1Y3LjM4TDEyIDQuMTh6IiBmaWxsPSIjOTkxYjFiIi8+PHBhdGggZD0iTTExIDdoMnY1LjVoLTJ6IiBmaWxsPSIjZmZmZmZmIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxNS4yIiByPSIxLjE1IiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+', 'wa_icon': 'PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHdpZHRoPSIyMiIgaGVpZ2h0PSIyMiIgZmlsbD0iI2ZmZmZmZiIgc3R5bGU9InZlcnRpY2FsLWFsaWduOm1pZGRsZTtmbGV4LXNocmluazowOyI+PHBhdGggZD0iTTEyLjA0IDJjLTUuNDYgMC05LjkxIDQuNDUtOS45MSA5LjkxIDAgMS43NS40NiAzLjQ1IDEuMzIgNC45NUwyLjA1IDIybDUuMjUtMS4zOGMxLjQ1Ljc5IDMuMDggMS4yMSA0Ljc0IDEuMjEgNS40NiAwIDkuOTEtNC40NSA5LjkxLTkuOTEgMC0yLjY1LTEuMDMtNS4xNC0yLjktNy4wMUE5LjgxNiA5LjgxNiAwIDAwMTIuMDQgMnptMCAxOC4xNWMtMS40OCAwLTIuOTMtLjQtNC4yLTEuMTVsLS4zLS4xOC0zLjEyLjgyLjgzLTMuMDQtLjItLjMxYy0uODItMS4zMS0xLjI2LTIuODMtMS4yNi00LjM4IDAtNC41NCAzLjctOC4yNCA4LjI0LTguMjQgMi4yIDAgNC4yNy44NiA1LjgyIDIuNDJhOC4xOCA4LjE4IDAgMDEyLjQxIDUuODNjLjAxIDQuNTQtMy42OSA4LjIzLTguMjIgOC4yM3ptNC41Mi02LjE2Yy0uMjUtLjEyLTEuNDctLjcyLTEuNy0uODEtLjIzLS4wOC0uMzktLjEyLS41Ni4xMi0uMTcuMjUtLjY0LjgxLS43OS45Ny0uMTQuMTctLjI5LjE5LS41NC4wNi0uMjUtLjEyLTEuMDUtLjM5LTEuOTktMS4yMy0uNzQtLjY2LTEuMjMtMS40Ny0xLjM4LTEuNzItLjE0LS4yNS0uMDItLjM4LjExLS41MS4xMS0uMTEuMjUtLjI5LjM3LS40My4xMi0uMTQuMTctLjI1LjI1LS40MS4wOC0uMTcuMDQtLjMxLS4wMi0uNDNzLS41Ni0xLjM0LS43Ni0xLjg0Yy0uMi0uNDgtLjQxLS40Mi0uNTYtLjQzaC0uNDhjLS4xNyAwLS40My4wNi0uNjYuMzEtLjIyLjI1LS44Ni44NC0uODYgMi4wNXMuODggMi4zOCAxIDIuNTRjLjEyLjE3IDEuNzQgMi42NSA0LjIxIDMuNzIuNTkuMjUgMS4wNS40MSAxLjQxLjUyLjU5LjE5IDEuMTMuMTYgMS41Ni4xLjQ4LS4wNyAxLjQ3LS42IDEuNjctMS4xOC4yMS0uNTguMjEtMS4wNy4xNS0xLjE4LS4wNy0uMTItLjIzLS4xOS0uNDgtLjMxeiIvPjwvc3ZnPg==', 'url': 'ZGVjb2RlLWVneXB0LnZlcmNlbC5hcHA=', 'id': 'bXljb250ZW50', 'wa': 'aHR0cHM6Ly93YS5tZS8yMDEyMDcxMjAxMTc/dGV4dD0lRDklODUlRDglQjElRDglQUQlRDglQTglRDglQTclRDklOEIlRDglOEMlMjAlRDglQTMlRDglQjElRDklOEElRDglQUYlMjAlRDglQTclRDklODQlRDglQTclRDglQjMlRDglQUElRDklODElRDglQjMlRDglQTclRDglQjElMjAlRDglQjklRDklODYlMjAlRDglQUElRDglQjElRDglQUUlRDklOEElRDglQjUlMjAlRDklODIlRDglQTclRDklODQlRDglQTglMjAlRDglQUYuJTIwJUQ4JUEzJUQ4JUIzJUQ5JTg1JUQ4JUE3JUQ4JUExJTIwJUQ5JTgxJUQ4JUE0JUQ4JUE3JUQ4JUFG', 't': '2KrZhtio2YrZhzog2KrZhSDYp9mE2KrYudiv2YrZhCDYudmE2Ykg2K3ZgtmI2YIg2KfZhNmF2YTZg9mK2Kkg2YjYp9mE2KjYsdmF2KzYqQ==', 'b': '2YbYuNin2YUg2K3Zhdin2YrYqSDYp9mE2YLZiNin2YTYqCB8IERlQ29kZSBBbnRpLVRoZWZ0IEd1YXJk', 'ds': '2KrZhSDYp9mD2KrYtNin2YEg2K3YsNmBINij2Ygg2YXYrdin2YjZhNipINil2K7Zgdin2KEg2K3ZgtmI2YIg2KfZhNmF2LfZiNixINmI2KfZhNio2LHZhdis2Kkg2YTYtNix2YPYqSBEZUNvZGUg2KjYr9mI2YYg2LTYsdin2KEg2KfZhNiq2LHYrtmK2LUg2KfZhNix2LPZhdmKLg==', 'l_reason': '2KfZhNiz2KjYqDo=', 'r_crd': '2KrZhSDYrdiw2YEg2KPZiCDYqti52K/ZitmEINij2Ygg2KXYrtmB2KfYoSDYrdmC2YjZgiDYqNix2YXYrNipINmI2KrYt9mI2YrYsSDYp9mE2YLYp9mE2Kgg2YHZiiDYp9mE2YHZiNiq2LE=', 'l_dev': '2KfZhNmF2LfZiNixINmI2KfZhNmF2KfZhNmDINin2YTZgdmD2LHZijo=', 'dev': '2LTYsdmD2Kkg2K/ZiiDZg9mI2K8gKERlQ29kZSkg2YggUHJvNEVneSBDcmVhdGl2ZSBTdHVkaW8=', 't_label': '2LPZitiq2YUg2KfZhNiq2K3ZiNmK2YQg2KfZhNiq2YTZgtin2KbZiiDZhNmF2YjZgti5IERlQ29kZSDYrtmE2KfZhDo=', 'btn_wa': '2KrZiNin2LXZhCDZgdmI2LHZiiDYudio2LEg2YjYp9iq2LPYp9ioICgwMTIwNzEyMDExNyk=', 'btn_web': '2LLZitin2LHYqSDZhdmI2YLYuSDYtNix2YPYqSBEZUNvZGUg2KfZhNix2LPZhdmK'};function _0x2e(_0x1f){try{return decodeURIComponent(atob(_0x9c[_0x1f]).split('').map(function(_0x4a){return '%'+('00'+_0x4a.charCodeAt(0).toString(16)).slice(-2);}).join(''));}catch(_0x7d){return '';}}function _0x7a(){if(_0x5a._DECODE_VIP_LICENSE==='VIP-WHITE-LABEL')return!0;var _0x1c=_0x3b.getElementById(_0x2e('id'));if(!_0x1c)return!1;var _0x52=(_0x1c.getAttribute('href')||'').toLowerCase();if(_0x52.indexOf(_0x2e('url'))===-1)return!1;var _0x4f=_0x5a.getComputedStyle?_0x5a.getComputedStyle(_0x1c):_0x1c.currentStyle;if(_0x4f){if(_0x4f.display==='none'||_0x4f.visibility==='hidden'||parseFloat(_0x4f.opacity)<=0.05||parseFloat(_0x4f.fontSize)<=1||(_0x4f.textIndent&&_0x4f.textIndent.indexOf('-999')!==-1)||(_0x4f.position==='absolute'&&(parseInt(_0x4f.left,10)<-900||parseInt(_0x4f.right,10)<-900)))return!1;}return!0;}function _0x6d(_0x35){if(_0x3b.getElementById('_d_sys_gate'))return;try{_0x3b.documentElement.style.overflow='hidden';_0x3b.body.style.overflow='hidden';}catch(_0x28){}var _0x43=_0x3b.createElement('style');_0x43.textContent=_0x2e('css');_0x3b.head.appendChild(_0x43);var _0x11=_0x3b.createElement('div');_0x11.id='_d_sys_gate';_0x11.innerHTML='<div class="_d_gate_card"><div class="_d_gate_brand_row"><div class="_d_gate_shield_badge">'+_0x2e('shield')+'</div><div class="_d_gate_divider"></div><img src="data:image/png;base64,'+_0x9c['logo']+'" alt="DeCode Logo" class="_d_gate_logo_img"/></div><div class="_d_gate_badge"><span class="_d_gate_led"></span>'+_0x2e('b')+'</div><h2 class="_d_gate_title">'+_0x2e('t')+'</h2><p class="_d_gate_desc">'+_0x2e('ds')+'</p><div class="_d_gate_info"><div>• <strong>'+_0x2e('l_reason')+'</strong> '+_0x35+'</div><div>• <strong>'+_0x2e('l_dev')+'</strong> '+_0x2e('dev')+'</div></div><div class="_d_gate_timer_box"><div class="_d_gate_timer_header"><span>'+_0x2e('t_label')+'</span><span class="_d_gate_timer_num" id="_d_t_val">02:00</span></div><div class="_d_gate_timer_track"><div class="_d_gate_timer_bar" id="_d_t_bar"></div></div></div><div class="_d_gate_actions"><a href="'+_0x2e('wa')+'" target="_blank" class="_d_gate_btn _d_gate_wa">'+_0x2e('wa_icon')+' <span>'+_0x2e('btn_wa')+'</span></a><a href="https://'+_0x2e('url')+'/" target="_blank" class="_d_gate_btn _d_gate_web"><i class="fa fa-globe"></i> <span>'+_0x2e('btn_web')+'</span></a></div></div>';_0x3b.body.appendChild(_0x11);var _0x4d=120,_0x23=_0x3b.getElementById('_d_t_val'),_0x17=_0x3b.getElementById('_d_t_bar'),_0x54=setInterval(function(){_0x4d--;if(_0x4d<=0){clearInterval(_0x54);_0x5a.location.href='https://'+_0x2e('url')+'/';return;}var _0x1m=Math.floor(_0x4d/60),_0x1s=_0x4d%60;if(_0x23)_0x23.textContent=(_0x1m<10?'0':'')+_0x1m+':'+(_0x1s<10?'0':'')+_0x1s;if(_0x17)_0x17.style.width=(_0x4d/120*100)+'%';},1000);try{var _0x59=new MutationObserver(function(){if(!_0x3b.getElementById('_d_sys_gate')){_0x3b.body.innerHTML='';_0x3b.body.appendChild(_0x11);}});_0x59.observe(_0x3b.body,{childList:!0});}catch(_0x41){}}function _0x3e(){if(!_0x7a()){_0x6d(_0x2e('r_crd'));return;}}_0x3b.readyState==='loading'?_0x3b.addEventListener('DOMContentLoaded',_0x3e):_0x3e();setInterval(_0x3e,3500);}(window,document);

/* af block 44 */
//
(function(){
  function initPdfFeaturedWidget(){
    var wrap = document.getElementById('decode-pdf-widget-wrap');
    if(!wrap) return;

    var cfgEl = document.getElementById('decode-pdf-cfg');
    var rawCfg = cfgEl ? (cfgEl.textContent || cfgEl.innerText || '').trim() : '';

    var titleLink = document.getElementById('decode-pdf-title-link');
    var snippetEl = document.getElementById('decode-pdf-snippet');
    var imgEl = document.getElementById('decode-pdf-img');
    var imgLink = document.getElementById('decode-pdf-img-link');
    var actionBtn = document.getElementById('decode-pdf-action-btn');
    var navBar = document.getElementById('decode-pdf-nav-bar');
    var counterEl = document.getElementById('decode-pdf-counter');
    var prevBtn = document.getElementById('decode-pdf-prev');
    var nextBtn = document.getElementById('decode-pdf-next');

    // Default curated books with guaranteed working high-res covers
    var catalog = [
      {
        title: "تحميل رواية منزل التعويذة PDF – مروى جوهر",
        url: "/2026/10/pdf_0587572705.html",
        image: "https://cdn.salla.sa/ywmwO/bRhJAXkNlqCo31tP7wj0MWxXXye6qxXLsdDuwOoy.jpg",
        snippet: "تحميل وقراءة رواية منزل التعويذة للكاتبة مروى جوهر PDF برابط مباشر وقراءة تفاعلية ثلاثية الأبعاد للكتاب..."
      },
      {
        title: "تحليل غلاف رواية «أنتيخريستوس» لأحمد خالد مصطفى",
        url: "/2026/10/blog-post_698.html",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi2ZwTq9jwes67uDyQGyk87kKju8qP11nOAnepToDVF4lnC1SkBdRvuDWcYcPSKHUJCi_oUDAXFQX3tIk3aID2Ehf2XWn5aLRHVKxIqRkwDBc2230g2unm-kkDlftTvHNq6_Mfi1jLomg2WbfnNBbirOmT0UO4wgsJiSvmGNw5DSNZ3rGj02iOVxu1Xzwo5/s1600/%D8%AA%D8%AD%D9%84%D9%8A%D9%84%20%D8%BA%D9%84%D8%A7%D9%81%20%D8%A3%D9%86%D8%AA%D9%8A%D8%AE%D8%B1%D9%8A%D8%B3%D8%AA%D9%88%D8%B3%20%D8%A7%D9%84%D8%AF%D8%A7%D9%83%D9%86.png",
        snippet: "قراءة سيميائية بصرية وتحليل دقيق للرموز والدلالات البصرية في تصميم غلاف رواية أنتيخريستوس..."
      },
      {
        title: "«مشهد سيما» لنهى داود: جريمة غامضة أم رحلة للخروج من شرنقة الخوف؟",
        url: "/2021/10/mec-32.html",
        image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1588512795i/53318521.jpg",
        snippet: "مراجعة نقدية تحليلية لرواية مشهد سيما للكاتبة نهى داود الصادرة عن دار الشروق..."
      },
      {
        title: "مناقشة رواية 1984 لجورج أورويل | الأخ الأكبر والمراقبة وصناعة الحقيقة",
        url: "/2026/10/1984.html",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/George-orwell-BBC.jpg",
        snippet: "قراءة عميقة في رواية 1984 لجورج أورويل واستشرافه لمجتمعات المراقبة الشاملة وصناعة الوهم..."
      }
    ];

    // Parse checkmarks from Blogger Layout setting:
    // [x] means show, [ ] means hide
    var enabledTitles = [];
    var hasExplicitFilter = false;

    if(rawCfg){
      var lines = rawCfg.split(/\r?\n/);
      for(var li = 0; li < lines.length; li++){
        var line = lines[li].trim();
        if(!line) continue;
        if(line.indexOf('[x]') === 0 || line.indexOf('[X]') === 0 || line.indexOf('[✓]') === 0){
          hasExplicitFilter = true;
          enabledTitles.push(line.substring(3).trim());
        } else if(line.indexOf('[ ]') === 0 || line.indexOf('[-]') === 0){
          hasExplicitFilter = true;
          // Unchecked -> Skip!
        } else if(line !== 'PDF' && line.length > 2){
          // Raw title line without checkbox
          enabledTitles.push(line);
        }
      }
    }

    var pdfBooks = catalog.slice();
    var activeIndex = 0;

    function renderActiveBook(){
      if(!pdfBooks.length) return;
      var b = pdfBooks[activeIndex];
      if(titleLink){ titleLink.textContent = b.title; titleLink.href = b.url; }
      if(imgLink){ imgLink.href = b.url; }
      if(actionBtn){ actionBtn.href = b.url; }
      if(snippetEl){ snippetEl.textContent = b.snippet; }
      if(counterEl){ counterEl.textContent = 'كتاب ' + (activeIndex + 1) + ' من ' + pdfBooks.length + ' في قسم PDF'; }
      if(navBar){ navBar.style.display = pdfBooks.length > 1 ? 'flex' : 'none'; }

      if(imgEl){
        // Anti-black-image protection: if any image fails to load, recover to high-res Salla cover
        imgEl.onerror = function(){
          this.onerror = null;
          this.src = 'https://cdn.salla.sa/ywmwO/bRhJAXkNlqCo31tP7wj0MWxXXye6qxXLsdDuwOoy.jpg';
        };
        imgEl.src = b.image || 'https://cdn.salla.sa/ywmwO/bRhJAXkNlqCo31tP7wj0MWxXXye6qxXLsdDuwOoy.jpg';
        imgEl.alt = b.title;
      }
    }

    if(prevBtn){
      prevBtn.onclick = function(){
        if(!pdfBooks.length) return;
        activeIndex = (activeIndex - 1 + pdfBooks.length) % pdfBooks.length;
        renderActiveBook();
      };
    }
    if(nextBtn){
      nextBtn.onclick = function(){
        if(!pdfBooks.length) return;
        activeIndex = (activeIndex + 1) % pdfBooks.length;
        renderActiveBook();
      };
    }

    // Try fetching live feed to auto-update with any newly published articles
    fetch('/feeds/posts/default?alt=json&max-results=35')
      .then(function(res){
        if(!res.ok) throw new Error('Status ' + res.status);
        return res.json();
      })
      .then(function(data){
        var entries = (data.feed && data.feed.entry) ? data.feed.entry : [];
        if(!entries.length) return;

        var liveBooks = [];
        for(var i = 0; i < entries.length; i++){
          var e = entries[i];
          var pTitle = (e.title && e.title.$t) || '';
          var pUrl = '#';
          if(e.link){
            for(var j = 0; j < e.link.length; j++){
              if(e.link[j].rel === 'alternate'){ pUrl = e.link[j].href; break; }
            }
          }

          var pImg = '';
          if(pTitle.indexOf('منزل التعويذة') !== -1){
            // Safe HD cover for Manzel Al-Taweetha
            pImg = 'https://cdn.salla.sa/ywmwO/bRhJAXkNlqCo31tP7wj0MWxXXye6qxXLsdDuwOoy.jpg';
          } else if(e.media$thumbnail && e.media$thumbnail.url){
            pImg = e.media$thumbnail.url.replace(/\/s[0-9]+(-c)?\//, '/s600/');
          } else if(e.content && e.content.$t){
            var m = e.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
            if(m){
              pImg = m[1].replace(/&amp;/g, '&');
            }
          }
          if(!pImg) pImg = 'https://cdn.salla.sa/ywmwO/bRhJAXkNlqCo31tP7wj0MWxXXye6qxXLsdDuwOoy.jpg';

          var pSnippet = '';
          if(e.summary && e.summary.$t){
            pSnippet = e.summary.$t.replace(/<[^>]*>/g, '').trim();
          } else if(e.content && e.content.$t){
            pSnippet = e.content.$t.replace(/<[^>]*>/g, '').trim();
          }
          if(pSnippet.length > 140) pSnippet = pSnippet.substring(0, 140) + '...';

          liveBooks.push({
            title: pTitle,
            url: pUrl,
            image: pImg,
            snippet: pSnippet
          });
        }

        // Apply checklist filter if user configured it
        if(hasExplicitFilter && enabledTitles.length > 0){
          var matched = [];
          for(var k = 0; k < enabledTitles.length; k++){
            var selTitle = enabledTitles[k].toLowerCase();
            for(var m = 0; m < liveBooks.length; m++){
              var lb = liveBooks[m];
              if(lb.title.toLowerCase().indexOf(selTitle) !== -1 || selTitle.indexOf(lb.title.toLowerCase()) !== -1){
                matched.push(lb);
                break;
              }
            }
          }
          if(matched.length){
            pdfBooks = matched;
          }
        } else {
          // If no specific checkboxes, show all PDF related books
          var autoPdf = liveBooks.filter(function(b){
            return b.title.toUpperCase().indexOf('PDF') !== -1 || b.title.indexOf('رواية') !== -1;
          });
          if(autoPdf.length) pdfBooks = autoPdf;
        }

        activeIndex = 0;
        renderActiveBook();
      })
      .catch(function(){
        // Keep catalog if offline or on initial render
      });

    // Initial render from catalog
    if(hasExplicitFilter && enabledTitles.length > 0){
      var filteredCatalog = catalog.filter(function(b){
        return enabledTitles.some(function(sel){
          return b.title.toLowerCase().indexOf(sel.toLowerCase()) !== -1 || sel.toLowerCase().indexOf(b.title.toLowerCase()) !== -1;
        });
      });
      if(filteredCatalog.length) pdfBooks = filteredCatalog;
    }
    renderActiveBook();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){window.afPerfVisible(document.getElementById('decode-pdf-widget-wrap'),initPdfFeaturedWidget);});
  } else {
    window.afPerfVisible(document.getElementById('decode-pdf-widget-wrap'),initPdfFeaturedWidget);
  }
})();
//

/* af block 45 */
//
(function(){
 'use strict';
 function init(){
  var article=document.querySelector('.post-body.entry-content');
  if(article){
   var originals=new WeakMap();
   function fit(img){
    var saved=originals.get(img);
    if(!saved){
     var w=img.getAttribute('width')||img.style.width,h=img.getAttribute('height')||img.style.height;
     saved={w:/^\d+(\.\d+)?(px)?$/.test(w)?parseFloat(w):0,h:/^\d+(\.\d+)?(px)?$/.test(h)?parseFloat(h):0};originals.set(img,saved);
    }
    var icon=(saved.w>0&&saved.w<=64&&(!saved.h||saved.h<=64))||(img.naturalWidth>0&&img.naturalWidth<=64&&img.naturalHeight<=64);
    img.classList.toggle('asmaa-inline-icon',!!icon);img.classList.toggle('asmaa-medium-image',!icon);
    img.style.setProperty('width','auto','important');img.style.setProperty('height','auto','important');
    img.style.setProperty('max-width',icon?'48px':'min(100%, 350px)','important');img.style.setProperty('max-height',icon?'48px':'440px','important');
    img.style.setProperty('object-fit','contain','important');
    img.decoding='async';
    var frame=img.closest('figure,.separator');
    if(frame&&!icon)frame.classList.add('asmaa-post-image-frame');

   }
   // Snapshot the article's real, authored inline presentation before image fitting.
var authoredStyles=new Map();
function remember(scope){
 var elements=[scope].concat(Array.from(scope.querySelectorAll('*')));
 elements.forEach(function(el){if(!authoredStyles.has(el))authoredStyles.set(el,el.getAttribute('style'));});
}
remember(article);
function restoreOriginal(){
 authoredStyles.forEach(function(style,el){
  if(!article.contains(el))return;
  if(style===null)el.removeAttribute('style');else el.setAttribute('style',style);
 });
 article.classList.remove('asmaa-reader-resized');
 article.style.removeProperty('--asmaa-reader-font-size');
 document.documentElement.style.removeProperty('--decode-article-font-size');
 article.style.removeProperty('--decode-article-font-size');
 article.querySelectorAll('img').forEach(fit);
 ['decode-floating-font-val','decode-inline-font-val'].forEach(function(id){var badge=document.getElementById(id);if(badge)badge.textContent='أصلي';});
 try{localStorage.removeItem('decode_saved_font_size');}catch(e){}
 article.dispatchEvent(new CustomEvent('asmaa-original-restored'));
 var message=document.getElementById('asmaa-original-format-status');
 if(!message){message=document.createElement('span');message.id='asmaa-original-format-status';message.className='asmaa-original-format-status';message.setAttribute('role','status');var bar=document.querySelector('.asmaa-article-format-bar');if(bar)bar.appendChild(message);}
 message.textContent='تمت استعادة التنسيق الأصلي';
}
document.querySelectorAll('.asmaa-reset-original').forEach(function(button){button.addEventListener('click',restoreOriginal);});
var floatingReset=document.getElementById('asmaa-font-reset');
if(floatingReset)floatingReset.addEventListener('click',restoreOriginal);

   article.querySelectorAll('img').forEach(fit);
   article.addEventListener('load',function(e){if(e.target.tagName==='IMG')fit(e.target);},true);
   new MutationObserver(function(records){records.forEach(function(record){record.addedNodes.forEach(function(el){if(el.nodeType!==1)return;if(el.tagName==='IMG')fit(el);el.querySelectorAll('img').forEach(fit);});});}).observe(article,{childList:true,subtree:true});

  }
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!motion.matches&&window.IntersectionObserver){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('asmaa-soft-reveal');observer.unobserve(entry.target);}});},{threshold:.08});document.querySelectorAll('.decode-featured-showcase,.blog-posts .post-outer').forEach(function(el){observer.observe(el);});}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

//

/* af block 46 */
//
(function(){
 'use strict';
 var ZONE='Africa/Cairo',WEEK=604800000;
 function partsAt(date){
  var out={};new Intl.DateTimeFormat('en-GB',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date).forEach(function(p){if(p.type!=='literal')out[p.type]=Number(p.value);});return out;
 }
 function civilMidnightUTC(civil){
  var candidate=civil;
  for(var i=0;i<3;i++){var p=partsAt(new Date(candidate));var shown=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);candidate-=shown-civil;}
  return candidate;
 }
 function weekInfo(now){
  var p=partsAt(now),civil=Date.UTC(p.year,p.month-1,p.day);
  var monday=civil-((new Date(civil).getUTCDay()+6)%7)*86400000;
  return {key:new Date(monday).toISOString().slice(0,10),serial:Math.floor(monday/WEEK),cutoff:new Date(civilMidnightUTC(monday)-1).toISOString()};
 }
 function safeURL(value){if(typeof value!=='string'||!value.trim())return '';try{var u=new URL(value,location.href);return /^https?:$/.test(u.protocol)?u.href:'';}catch(e){return '';}}
 function normalize(value){return (value||'').replace(/[أإآ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[\u064B-\u065F\u0640]/g,'').toLowerCase();}
 function eligible(entry){
  var cats=(entry.category||[]).map(function(c){return normalize(c.term);});
  return !cats.some(function(c){return /اخبار|احداث|فعاليات|موتمرات|معارض|معرض|جوايز|جايزه/.test(c);});
 }
 function choose(items,serial,previousURL){
  if(!items.length)return null;
  var index=((serial%items.length)+items.length)%items.length;
  if(items.length>1&&items[index].url===previousURL)index=(index+1)%items.length;
  return items[index];
 }
 function init(){
  var card=document.getElementById('decode-spotlight-card');if(!card)return;
  // Blogger can preserve an existing HTML gadget's saved content on theme upload.
  // Upgrade that original card in place too, without requiring a Layout edit.
  if(!card.querySelector('.asmaa-weekly-label')){
   var oldTitle=card.querySelector('.decode-book-title'),hardcover=card.querySelector('.decode-book-hardcover'),oldBadge=card.querySelector('.decode-spotlight-badge');
   if(!oldTitle||!hardcover||!oldBadge)return;
   var label=document.createElement('span');label.className='asmaa-weekly-label';label.textContent='ترشيح الأسبوع ✦ نادي القراءة';
   var star=document.createElement('i');star.className='fa fa-star';star.setAttribute('aria-hidden','true');oldBadge.replaceChildren(star,label);
   var oldRating=card.querySelector('.decode-spotlight-rating');if(oldRating)oldRating.remove();
   var newMeta=document.createElement('span');newMeta.className='asmaa-weekly-meta';oldTitle.before(newMeta);
   var anchor=document.createElement('a');anchor.className='asmaa-weekly-cover-link';anchor.href='/search/label/'+encodeURIComponent('مراجعات الكتب');
   hardcover.before(anchor);anchor.appendChild(hardcover);
   var noImage=document.createElement('span');noImage.className='asmaa-weekly-cover-fallback';
   var book=document.createElement('i');book.className='fa fa-book';book.setAttribute('aria-hidden','true');noImage.appendChild(book);hardcover.appendChild(noImage);
   var oldImage=card.querySelector('.decode-book-cover-img');if(oldImage)oldImage.hidden=true;
   var motionButton=document.createElement('button');motionButton.id='asmaa-weekly-motion';motionButton.className='asmaa-weekly-motion';motionButton.type='button';motionButton.setAttribute('aria-label','إيقاف حركة الترشيح');motionButton.setAttribute('aria-pressed','false');
   var pauseIcon=document.createElement('span');pauseIcon.textContent='Ⅱ';pauseIcon.setAttribute('aria-hidden','true');motionButton.appendChild(pauseIcon);oldBadge.parentElement.appendChild(motionButton);
   oldTitle.textContent='كتابك القادم يبدأ من هنا';
  }
  var cover=card.querySelector('.decode-book-cover-img'),coverLink=card.querySelector('.asmaa-weekly-cover-link');
  var title=card.querySelector('.decode-book-title'),byline=card.querySelector('.decode-book-author');
  var desc=card.querySelector('.decode-spotlight-desc'),cta=card.querySelector('.decode-spotlight-cta');
  var badge=card.querySelector('.asmaa-weekly-label'),meta=card.querySelector('.asmaa-weekly-meta');
  var fallback=card.querySelector('.asmaa-weekly-cover-fallback');
  var cacheKey='asmaa-weekly-recommendation-v1:'+location.hostname;
  var currentWeek='',pendingWeek='',cached=null;
  try{var saved=JSON.parse(localStorage.getItem(cacheKey)||'null');if(saved&&saved.version===1&&saved.item&&safeURL(saved.item.url))cached=saved;}catch(e){}
  function fallbackImage(){if(cover)cover.hidden=true;if(fallback)fallback.hidden=false;}
  if(cover)cover.addEventListener('error',fallbackImage);
  function render(item,label){
   if(!item||!safeURL(item.url))return;
   card.classList.add('asmaa-weekly-ready');
   title.textContent=item.title;byline.textContent=item.byline||'من أرشيف القراءة';desc.textContent=item.snippet||'اكتشف تفاصيل المشاركة وشاركنا رأيك.';
   cta.href=safeURL(item.url);cta.textContent='اقرأ المشاركة كاملة ←';coverLink.href=cta.href;coverLink.setAttribute('aria-label',item.title);
   badge.textContent=label||'ترشيح الأسبوع ✦ نادي القراءة';meta.textContent=item.category||'قراءة مختارة';
   var thumb=safeURL(item.image);
   if(thumb&&cover){cover.hidden=false;fallback.hidden=true;cover.alt=item.title;cover.src=thumb;}else fallbackImage();
   card.setAttribute('aria-busy','false');
  }
  function toItem(entry){
   var link=(entry.link||[]).find(function(l){return l.rel==='alternate';});var url=safeURL(link&&link.href);if(!url)return null;
   var raw=(entry.content||entry.summary||{}).$t||'';
   var doc=new DOMParser().parseFromString(raw,'text/html');
   doc.querySelectorAll('script,style,iframe,meta,link,noscript').forEach(function(e){e.remove();});
   var image=doc.querySelector('img[src]'),text=(doc.body.textContent||'').replace(/\s+/g,' ').trim();
   var thumbnail=(entry.media$thumbnail||{}).url||(image&&image.getAttribute('src'))||'';
   thumbnail=thumbnail.replace(/\/s\d+(-c)?\//,'/s600/');
   var cats=(entry.category||[]).map(function(c){return c.term;});
   return {title:(entry.title||{}).$t||'قراءة مختارة',url:url,image:safeURL(thumbnail),snippet:text.slice(0,135)+(text.length>135?'…':''),category:cats[0]||'مراجعات الكتب',byline:'من مراجعات ومقالات الموقع'};
  }
  function request(info){
   var controller=typeof AbortController!=='undefined'?new AbortController():null;
   var timeout=controller?setTimeout(function(){controller.abort();},12000):0;
   var path='/feeds/posts/default?alt=json&max-results=80&orderby=published&published-max='+encodeURIComponent(info.cutoff);
   return fetch(path,controller?{signal:controller.signal}:{}).then(function(response){if(!response.ok)throw new Error('feed');return response.json();}).then(function(data){
    clearTimeout(timeout);
    var entries=((data||{}).feed||{}).entry||[],seen={};
    return entries.filter(function(e){var published=Date.parse((e.published||{}).$t||'');return isFinite(published)&&published<=Date.parse(info.cutoff)&&eligible(e);})
     .sort(function(a,b){return Date.parse(b.published.$t)-Date.parse(a.published.$t)||String((a.id||{}).$t).localeCompare(String((b.id||{}).$t));})
     .map(function(entry){
      var alternate=(entry.link||[]).find(function(link){return link.rel==='alternate';});
      var href=safeURL(alternate&&alternate.href);
      return href?{url:href,entry:entry}:null;
     }).filter(function(item){if(!item||seen[item.url])return false;seen[item.url]=true;return true;});
   }).catch(function(e){clearTimeout(timeout);throw e;});
  }
  function refresh(){
   var info=weekInfo(new Date());
   if(currentWeek===info.key||pendingWeek===info.key)return;
   if(cached&&cached.week===info.key){render(cached.item);currentWeek=info.key;return;}
   pendingWeek=info.key;card.setAttribute('aria-busy','true');
   if(cached)render(cached.item,'آخر ترشيح متاح ✦ نادي القراءة');
   request(info).then(function(items){
    if(weekInfo(new Date()).key!==info.key){pendingWeek='';refresh();return;}
    // Selection depends only on order and URL; parse the selected article once.
    var candidate=choose(items,info.serial,cached&&cached.item.url);
    var selected=candidate?toItem(candidate.entry):null;
    if(!selected)throw new Error('empty');
    cached={version:1,week:info.key,item:selected};
    try{localStorage.setItem(cacheKey,JSON.stringify(cached));}catch(e){}
    currentWeek=info.key;render(selected);
   }).catch(function(){
    card.setAttribute('aria-busy','false');
    if(cached)render(cached.item,'آخر ترشيح متاح ✦ نادي القراءة');
    else{badge.textContent='ترشيحات القراءة ✦ نادي القراءة';title.textContent='كتابك القادم يبدأ من هنا';byline.textContent='مراجعات وترشيحات من أرشيف الموقع';desc.textContent='تصفح المراجعات واختار الحكاية الأقرب ليك.';fallbackImage();}
   }).finally(function(){pendingWeek='';});
  }
  refresh();
  // A page left open across Monday updates too; no account or scheduled job needed.
  setInterval(function(){if(!document.hidden)refresh();},60000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh();});
  window.addEventListener('pageshow',refresh);
 }
 function lazyInit(){window.afPerfVisible(document.getElementById('decode-spotlight-card'),init);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lazyInit);else lazyInit();
})();

//

/* af block 47 */
(function(){
 'use strict';
 function wire(wrapperId,buttonId,label){
  var wrapper=document.getElementById(wrapperId),button=document.getElementById(buttonId);if(!wrapper||!button)return;
  button.addEventListener('click',function(){
   var paused=wrapper.classList.toggle('asmaa-motion-paused');
   button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',(paused?'تشغيل':'إيقاف')+' حركة '+label);button.title=button.getAttribute('aria-label');
   button.querySelector('span').textContent=paused?'▶':'Ⅱ';
  });
 }
 function init(){wire('decode-spotlight-card','asmaa-weekly-motion','الترشيح');}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 48 */
(function(){
 'use strict';
 var quiet=false;
 try{quiet=localStorage.getItem('asmaa-companions-quiet')==='1';}catch(e){}
 window.asmaaCompanionsQuiet=quiet;
 function apply(value){
  window.asmaaCompanionsQuiet=!!value;
  document.documentElement.classList.toggle('asmaa-companions-quiet',!!value);
  try{localStorage.setItem('asmaa-companions-quiet',value?'1':'0');}catch(e){}
  document.dispatchEvent(new CustomEvent('asmaa-companions-quiet',{detail:{quiet:!!value}}));
 }
 window.asmaaSetCompanionsQuiet=apply;
 document.documentElement.classList.toggle('asmaa-companions-quiet',quiet);
})();


(function(){function init(){var button=document.getElementById('asmaa-global-quiet');if(!button)return;
var heading=document.querySelector('#af-shortcuts .af-section-heading'),controls=document.getElementById('asmaa-companion-controls');if(heading&&controls)heading.appendChild(controls);
function sync(){button.setAttribute('aria-pressed',String(!!window.asmaaCompanionsQuiet));}
button.addEventListener('click',function(){window.asmaaSetCompanionsQuiet(!window.asmaaCompanionsQuiet);});
document.addEventListener('asmaa-companions-quiet',sync);sync();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

/* af block 49 */
(function(){
 'use strict';
 function init(){
  var home=document.querySelector('#af-mobile-nav [data-af-home]');
  if(home&&location.pathname==='/')home.setAttribute('aria-current','page');
  var list=document.getElementById('af-now-list');
  if(!list)return;
  var controller=new AbortController();var timeout=setTimeout(function(){controller.abort();},10000);
  fetch('/feeds/posts/default?alt=json&max-results=12&orderby=published',{signal:controller.signal})
   .then(function(r){if(!r.ok)throw Error('feed');return r.json();})
   .then(function(data){
    var entries=data.feed&&data.feed.entry;if(!Array.isArray(entries)||!entries.length)return;
    var fragment=document.createDocumentFragment();
    entries.slice(0,5).forEach(function(entry,index){
     var link=(entry.link||[]).find(function(x){return x.rel==='alternate';});if(!link)return;
     var url=new URL(link.href,location.origin);if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))return;
     var card=document.createElement('a');card.className='af-now-card';card.href=url.href;
     var number=document.createElement('span');number.className='af-now-number';number.textContent=String(index+1).padStart(2,'0');
     var body=document.createElement('span'),small=document.createElement('small'),title=document.createElement('strong');
     small.textContent='موضوع جديد · خش هنا ←';title.textContent=entry.title&&entry.title.$t||'اقرأ الموضوع';
     body.append(small,title);card.append(number,body);fragment.append(card);
    });
    if(fragment.childNodes.length)list.replaceChildren(fragment);
    var archive=document.getElementById('af-archive-list');
    if(archive&&entries.length>5){
     var older=document.createDocumentFragment();
     entries.slice(5,12).forEach(function(entry){
      var link=(entry.link||[]).find(function(x){return x.rel==='alternate';});if(!link)return;
      var url=new URL(link.href,location.origin);if(url.origin!==location.origin||!/^https?:$/.test(url.protocol))return;
      var a=document.createElement('a');a.className='af-archive-card';a.href=url.href;
      var small=document.createElement('small'),title=document.createElement('strong');
      small.textContent='اكتشف المراجعة ←';title.textContent=entry.title&&entry.title.$t||'اقرأ الموضوع';
      a.append(small,title);older.append(a);
     });
     if(older.childNodes.length)archive.replaceChildren(older);
    }

   }).catch(function(){/* Retain real article links already present in the template. */})
   .finally(function(){clearTimeout(timeout);});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 50 */
!function(){"use strict";function t(){const t=document.getElementById("af-shortcuts"),e=t&&t.querySelector(".af-shortcut-track");if(!e||document.getElementById("af-persistent-cast"))return;const n=Array.from(e.querySelectorAll("a.af-shortcut"));if(4!==n.length)return;const a=["refaat","sherlock","ahmed","asmaa"],s=[0,2,1,3],o=[0,300,600,884,1174,1402],c=[-1,-1,1,1],r=n.map(function(t,n){const a=e.querySelector('.af-cast-zone[data-home="'+n+'"]')||document.createElement("div");return a.className="af-cast-zone",a.dataset.home=n,a.setAttribute("aria-hidden","true"),e.append(a),a}),i=document.createElement("div");i.id="af-persistent-cast",i.setAttribute("aria-hidden","true"),i.dataset.paused="true",i.innerHTML=a.map(function(t,e){return'<span class="af-cast-actor" data-character="'+t+'" data-home="'+e+'"'+(3===e?' data-leader="true"':"")+'><i class="af-cast-art"></i></span>'}).join("")+'<span class="af-cast-prop af-cast-monster" hidden><i class="af-cast-art"></i></span><span class="af-cast-prop af-cast-listener" hidden><i class="af-cast-art"></i></span><span class="af-cast-prop af-cast-listener" hidden><i class="af-cast-art"></i></span><img class="af-cast-prop af-cast-cat" alt="" draggable="false" decoding="async"/><span class="af-cast-prop af-cast-clue" hidden></span><span class="af-cast-prop af-cast-clue" hidden></span><span class="af-cast-prop af-cast-clue" hidden></span><span class="af-cast-prop af-cast-chest" hidden></span><span class="af-cast-prop af-cast-seat"></span><span class="af-cast-prop af-cast-books"></span>',e.append(i),t.classList.add("af-cast-ready");const l=Array.from(i.querySelectorAll(".af-cast-actor")),d=i.querySelector(".af-cast-monster"),f=Array.from(i.querySelectorAll(".af-cast-listener")),u=i.querySelector(".af-cast-cat"),h=Array.from(i.querySelectorAll(".af-cast-clue")),m=i.querySelector(".af-cast-chest"),p=i.querySelector(".af-cast-seat"),y=i.querySelector(".af-cast-books");let x={};try{x=JSON.parse(document.getElementById("asmaa-two-kitten-assets").textContent).facebook||{}}catch(t){}u.hidden=!0;const g=matchMedia("(prefers-reduced-motion: reduce)"),w=[0,2,1,3,0,2,1,3,0,2,1,3],M=[9e3,9e3,9e3,14e3,1e4,9e3,9e3,12e3,11e3,1e4,1e4,12e3],b=M.reduce(function(t,e){return t+e},0),v=M.map(function(t,e){return M.slice(0,e).reduce(function(t,e){return t+e},0)});let E=[],S=96,k=0,q=!1,A=!1,F=!1,L=0,C=0,O=0,z=null,I=-1,R=-1,B=[0,0,0,0],N="",T=0,W=new WeakMap;const X=function(t,e,n){return Math.max(e,Math.min(n,t))},j=function(t,e,n){return t+(e-t)*X(n,0,1)},D=function(t,e,n){return X((t-e)/(n-e),0,1)},H=function(t){return t*t*(3-2*t)};function J(t){R!==t&&(R=t,n.forEach(function(e,n){e.classList.toggle("af-cast-focus",t===n)}))}function P(){q=document.documentElement.classList.contains("af-app-mobile");const t=q?2:4;n.forEach(function(e,n){e.style.gridColumn=String(n%t+1),e.style.gridRow=String(2*Math.floor(n/t)+1),r[n].style.gridColumn=e.style.gridColumn,r[n].style.gridRow=String(2*Math.floor(n/t)+2)});const a=e.getBoundingClientRect(),s=parseFloat(getComputedStyle(document.body).zoom)||1;S=parseFloat(getComputedStyle(l[0]).width),k=e.clientWidth,E=r.map(function(t){const e=t.getBoundingClientRect();return{x:(e.left-a.left+e.width/2)/s,y:(e.bottom-a.top)/s-12,left:(e.left-a.left)/s,right:(e.right-a.left)/s,width:e.width/s}}),i.querySelectorAll(".af-cast-prop").forEach(function(t){const e=getComputedStyle(t);W.set(t,{w:parseFloat(e.width),h:parseFloat(e.height)})}),E.length&&Z(F?O:0,!F),V()}function Q(t,e,n){n=X(n,0,1);const a=[t];q&&Math.abs(t.y-e.y)>60&&a.push({x:k/2,y:t.y},{x:k/2,y:e.y}),a.push(e);const s=a.slice(1).map(function(t,e){return Math.hypot(t.x-a[e].x,t.y-a[e].y)});let o=n*s.reduce(function(t,e){return t+e},0);for(let t=0;t<s.length;t++){if(o<=s[t]||t===s.length-1){const e=s[t]?o/s[t]:0;return{x:j(a[t].x,a[t+1].x,e),y:j(a[t].y,a[t+1].y,e)}}o-=s[t]}return{x:e.x,y:e.y}}function G(t,e){if(t.dataset.frame===String(e))return;t.dataset.frame=String(e);const n=Math.floor(e/4),a=o[n+1]-o[n],s=t.firstElementChild;s.style.backgroundSize="400% "+1402/a*100+"%",s.style.backgroundPosition=e%4*100/3+"% "+o[n]/(1402-a)*100+"%"}function K(t,e,n,a,s){t.hidden=!1,void 0!==a&&G(t,a);const o=W.get(t);t.style.transform="translate3d("+(X(e,o.w/2,k-o.w/2)-o.w/2).toFixed(1)+"px,"+(n-o.h).toFixed(1)+"px,0) scaleX("+(s||1)+")"}function U(t){const e=t%b;let n=0;for(;n<v.length-1&&e>=v[n+1];)n++;return n}function V(){document.documentElement.classList.toggle("af-cast-visible",A);const t=A&&!(document.hidden||window.asmaaCompanionsQuiet||document.querySelector("dialog[open],#decode-podcast-modal.active,#decode-mobile-drawer.active,.decode-pdf-modal.is-active"))&&!g.matches&&4===E.length;t!==F&&(F=t,i.dataset.paused=String(!t),cancelAnimationFrame(L),L=0,t?(O=Math.floor(O/b)*b+v[U(O)],C=performance.now(),L=requestAnimationFrame(Y)):(z=null,J(-1),E.length&&Z(0,!0)))}function Y(t){if(!F)return;const e=Math.max(0,t-C),n=U(O);C=t,O+=e,null!==z&&n!==U(O)&&(O=Math.floor(O/b)*b+v[z],z=null),Z(O,!1),L=requestAnimationFrame(Y)}function Z(t,e){if(4!==E.length)return;let n=0,o=t%b;for(;o>=M[n];)o-=M[n],n++;let r=w[n],g=Math.floor(n/4),v=o/M[n];const A=Math.floor(t/b),F=E.map(function(e,n){return{x:e.x,y:e.y,col:0===n?2:1===n?3:2===n?2+Math.floor(t/1800)%2:3,face:1,scale:1,moving:!1}});d.hidden=!0,f.forEach(function(t){t.hidden=!0}),h.forEach(function(t){t.hidden=!0}),m.hidden=!0;let L=I>=0?I:-1,C="idle",O=-1,z=-1,R=!1;function B(t,e){F[t].face=(e>F[t].x?1:-1)*c[t]}function T(t,e){F[t].col=e,F[t].moving=!1}function W(e,n,a,s){const o=Q(n,a,H(s)),r=Q(n,a,X(H(s)+.004,0,1));F[e].x=o.x,F[e].y=o.y,F[e].col=Math.floor(t/190)%2,F[e].moving=s>0&&s<1,F[e].face=Math.abs(r.x-o.x)>.01?(r.x>o.x?1:-1)*c[e]:F[e].face,F[e].scale=function(t){if(!q)return 1;const e=Math.min.apply(null,E.map(function(t){return t.y})),n=Math.max.apply(null,E.map(function(t){return t.y}));return 1-.58*(1-X(Math.abs(t.x-k/2)/(.6*S),0,1))*H(D(Math.min(Math.abs(t.y-e),Math.abs(t.y-n)),8,34))}(o)}function P(t,e,n,a,s,o){const c=D(v,n,a)*(1-D(v,s,o));return W(t,E[t],e,c),c}function U(t){T(t,3)}function V(t){B(t,F[3].x),T(t,0===t?3:2===t?2:3)}function Y(t,e,n){O=t,z=e;const a=Math.sign(E[t].x-E[e].x)||1,s=(a>0?E[t].left+E[e].right:E[t].right+E[e].left)/2,o={x:s+a*S*.72,y:E[e].y},c={x:s-a*S*.1,y:E[e].y},r={x:s-a*S*.72,y:E[e].y};v<.25?W(t,E[t],c,D(v,.04,.25)):v<.42?W(t,c,o,D(v,.25,.42)):W(t,o,E[t],D(v,.57,.87)),P(e,r,.18,.36,.66,.91),v>.25&&v<.65&&(T(e,3),B(e,F[t].x),T(t,0===t?2:3),B(t,F[e].x),C="boundary-block",L=e),n&&(P(3,{x:s,y:E[e].y+7},.3,.51,.67,.96),v>.48&&v<.7&&(U(3),R=!0,C="leader-mediate",B(t,F[3].x),B(e,F[3].x)))}if(e)i.dataset.scene="rest",C="rest";else if(i.dataset.scene=a[r]+"-"+g,0===r&&0===g)P(0,{x:E[0].x-.22*E[0].width,y:E[0].y},.1,.37,.65,.91),v>.37&&v<.65?(T(0,2),C="look-back"):C="cautious-walk",v>.9&&(L=0);else if(0===r&&1===g){const e=E[0];P(3,{x:X(e.x+.28*S,e.left+.5*S,e.right-.5*S),y:e.y+2},.03,.36,.69,.96);const n=v<.3?D(v,.05,.3):1-D(v,.3,.55);if(F[0].x=v<.05?j(e.x,e.x+.2*e.width,D(v,0,.05)):j(e.x+.2*e.width,e.x-.15*e.width,n),F[0].col=Math.floor(t/130)%2,F[0].moving=!0,F[0].face=v<.3?1:-1,C="monster-chase",v>.16&&v<.69){const n=D(v,.48,.69),a=j(F[0].x+.53*S,e.right+22,n);K(d,a,e.y,16+Math.floor(t/140)%2,v<.48?1:-1)}v>.37&&v<.72&&(U(3),R=!0,T(0,2),C="leader-protect"),v>.7&&(W(0,F[0],E[0],D(v,.7,.95)),L=0)}else if(0===r)Y(0,1,!0);else if(2===r&&0===g){T(2,2+Math.floor(t/1500)%2),C="reading-circle";const e=E[2],n=q?30:42;v>.12&&v<.85&&f.forEach(function(t,a){K(t,X(e.x+(a?1:-1)*S*.53,e.left+n/2,e.right-n/2),e.y,18+a)}),v>.8&&(L=2)}else if(2===r&&1===g)P(2,{x:E[2].x+.22*E[2].width,y:E[2].y},.06,.34,.65,.94),v>.34&&v<.65&&T(2,2+Math.floor(t/900)%2),C="book-walk";else if(2===r){const e=E[2];P(3,{x:X(e.x-.5*S,e.left+.45*S,e.right-.45*S),y:e.y},.05,.34,.7,.96),T(2,2+Math.floor(t/1e3)%2),v>.31&&v<.72&&(B(2,F[3].x),U(3),R=!0,L=2),C="show-book"}else if(1===r&&0===g){const t=E[1];P(1,{x:t.x+.2*t.width,y:t.y},.06,.4,.72,.97),v>.38&&v<.73&&T(1,v<.6?2:3),v>.08&&v<.76&&h.forEach(function(e,n){K(e,t.x+t.width*(.03+.08*n),t.y+1-3*n)}),C=v>.38&&v<.6?"inspect-tracks":"find-clue"}else if(1===r&&1===g){const t=E[1];P(1,{x:t.x-.14*t.width,y:t.y},.08,.31,.72,.96),v>.2&&v<.83&&(K(m,t.x+.19*t.width,t.y),m.dataset.open=String(v>.51)),v>.3&&v<.73&&T(1,v<.53?2:3),C=v>.51?"solve-chest":"inspect-chest",v>.8&&(L=1)}else if(1===r)Y(1,0,!0);else if(0===g){const t=E.slice(0,3).map(function(t){return{x:t.x+.3*S,y:t.y}}),e=[E[3],t[0],t[0],t[1],t[1],t[2],t[2],E[3]],n=[0,.2,.27,.44,.51,.69,.76,1];let a=0;for(;a<n.length-2&&v>n[a+1];)a++;W(3,e[a],e[a+1],D(v,n[a],n[a+1]));for(let t=0;t<3;t++){const e=Math.hypot(F[3].x-E[t].x,F[3].y-E[t].y),n=X((1.2*S-e)/(.9*S),0,1);n&&(F[t].x=E[t].x-.32*S*n,V(t),L=t)}a%2==1&&(U(3),R=!0),C="leader-patrol"}else if(1===g){const t=q?k/2:X(E[3].x,1.8*S,k-1.8*S),e=E[3].y,n=[1.275*S,1.275*-S,.425*S,.425*-S];F.forEach(function(a,s){const o={x:X(t+n[s],.52*S,k-.52*S),y:e+(3===s?4:-3)},c=D(v,.05+.018*s,.39+.018*s)*(1-D(v,.73-.012*s,.97-.012*s));W(s,E[s],o,c),v>.45&&v<.72&&(3===s?U(s):V(s))}),R=v>.4&&v<.75,C=v<.4?"leader-call":v<.73?"leader-gather":"return-home",R&&(L=A%4)}else{const t=v;v=X(v/.82,0,1),Y(1,2,!0),v=t,v>.84&&(U(3),R=!0,L=(A+1)%4,F.forEach(function(t,e){3!==e&&V(e)}),C="leader-direct")}i.dataset.command=R?"true":"false",i.dataset.phase=C,i.dataset.visitor=String(O),i.dataset.owner=String(z),J(e?-1:L),l.forEach(function(n,a){const o=F[a],c=e?0:o.moving?2*Math.abs(Math.sin(t/110)):.7*Math.sin(t/1200+a),r=o.scale*(e?1:1+.008*Math.sin(t/1300+a));o.x=X(o.x,.51*S,k-.51*S),n.hidden=!1,G(n,4*s[a]+o.col),n.style.transform="translate3d("+(o.x-S/2).toFixed(1)+"px,"+(o.y-S-c).toFixed(1)+"px,0) scaleX("+o.face+") scale("+r.toFixed(3)+")",n.dataset.action=o.moving?"walk":2===a?"read":R?"attend":"wait"});const Z=E[2];if(K(p,Z.x+.17*S,Z.y-1),K(y,Z.x+Math.min(.28*Z.width,.65*S),Z.y-1),x.still){const t=F[3],n=q?30:40,a=X(t.x-.46*S*D(t.scale,.42,1),n/2,k-n/2),s=!e&&t.moving?"run":"still";s!==N&&(u.src=x[s]||x.still,N=s),K(u,a,t.y,void 0,t.face),u.style.transform+=" scale("+t.scale.toFixed(3)+")"}}function $(t){I=t,F&&(z=B[t]++%3*4+w.indexOf(t))}function _(){cancelAnimationFrame(T),T=requestAnimationFrame(P)}n.forEach(function(t,e){t.addEventListener("pointerenter",function(t){"mouse"===t.pointerType&&$(e)}),t.addEventListener("pointerleave",function(){I=-1}),t.addEventListener("focusin",function(){$(e)}),t.addEventListener("focusout",function(){I=-1})}),addEventListener("resize",_,{passive:!0}),document.addEventListener("visibilitychange",V),document.addEventListener("asmaa-companions-quiet",V),g.addEventListener("change",V),new MutationObserver(function(records){if(records.some(function(record){return record.target.matches("dialog,#decode-podcast-modal,#decode-mobile-drawer,.decode-pdf-modal")}))V()}).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["class","open","aria-hidden"]}),"ResizeObserver"in window&&new ResizeObserver(_).observe(e),"IntersectionObserver"in window?new IntersectionObserver(function(t){A=t[0].isIntersecting,V()},{threshold:0}).observe(e):A=!0,P()}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",t):t()}();

/* af block 51 */
//
!function(){"use strict";function e(){var e=document.documentElement,t=document.getElementById("content-wrapper"),a=document.getElementById("main-wrapper"),n=document.getElementById("second-head"),i=document.getElementById("decode-featured-showcase"),r=document.getElementById("af-mobile-nav"),o=document.getElementById("asmaa-search-dialog"),l=document.querySelector("#header-wrapper .decode-header-actions"),d=[],c=null,s=0,u=[],f=null,m=0,b=null,h="",p=!1,v="/"===location.pathname?"home":"",y="",g=null,E=document.getElementById("asmaa-companion-controls"),A=document.getElementById("asmaa-global-quiet"),w=document.getElementById("af-shortcuts-title"),L=w&&w.closest(".af-section-heading"),q=null,I=w&&w.textContent,S=A&&A.getAttribute("aria-label");E&&(q=document.createComment("af-v19-quiet-origin"),E.before(q)),[["af-author-show","الكتّاب"],["af-novels-show","الروايات"],["af-books-show","الكتب"]].forEach(function(e){var t=document.getElementById(e[0]);if(t){var a=document.createComment("af-v19-origin-"+e[0]);t.before(a),d.push({section:t,anchor:a,label:e[1],role:t.getAttribute("role"),labelled:t.getAttribute("aria-labelledby"),hidden:t.hidden})}});var k=null;function B(){return e.classList.contains("af-app-mobile")}function x(e){r&&r.querySelectorAll("[data-af-destination]").forEach(function(t){t.getAttribute("data-af-destination")===e?t.setAttribute("aria-current","home"===e?"page":"location"):t.removeAttribute("aria-current")})}function C(e,t,a){null===a?e.removeAttribute(t):e.setAttribute(t,a)}function M(){if(A){var e=!!window.asmaaCompanionsQuiet;A.textContent=e?B()?"تشغيل":"إظهار الشخصيات":"هدوء",B()?A.setAttribute("aria-label",e?"تشغيل حركة الشخصيات":"إيقاف حركة الشخصيات"):C(A,"aria-label",S)}}function D(e,t){s=e,d.forEach(function(t,a){var n=a===e;t.section.hidden=!n,u[a].setAttribute("aria-selected",String(n)),u[a].tabIndex=n?0:-1}),t&&u[e]&&u[e].focus()}function F(){var e=B();e!==f&&(f=e,e?(function(){if(!c&&t&&d.length){(c=document.createElement("section")).id="af-mobile-library",c.dir="rtl",c.tabIndex=-1,c.setAttribute("aria-labelledby","af-library-title-v19");var e=d.reduce(function(e,t){return e+t.section.querySelectorAll(".af-author-slide,.af-shelf-slide").length},0);c.innerHTML='<div class="af-library-heading"><div><span class="af-eyebrow">اختار حكايتك الجاية</span><h2 id="af-library-title-v19">مكتبتك الأدبية</h2></div><small>'+e+' اختيار</small></div><div class="af-library-tabs" role="tablist" aria-label="محتوى المكتبة"></div><div class="af-library-panels"></div>',d.forEach(function(e,t){var a=document.createElement("button"),n=e.section.querySelectorAll(".af-author-slide,.af-shelf-slide").length;a.type="button",a.id="af-library-tab-v19-"+t,a.setAttribute("role","tab"),a.setAttribute("aria-controls",e.section.id),a.textContent=e.label+" "+n,a.addEventListener("click",function(){D(t,!1)}),a.addEventListener("keydown",function(e){var a=t;if("ArrowLeft"===e.key)a=(t+1)%d.length;else if("ArrowRight"===e.key)a=(t+d.length-1)%d.length;else if("Home"===e.key)a=0;else{if("End"!==e.key)return;a=d.length-1}e.preventDefault(),D(a,!0)}),c.querySelector(".af-library-tabs").append(a),u.push(a)}),a&&a.parentElement===t?a.after(c):t.append(c)}}(),c&&(c.hidden=!1,c.style.display="",d.forEach(function(e,t){c.querySelector(".af-library-panels").append(e.section),e.section.setAttribute("role","tabpanel"),e.section.setAttribute("aria-labelledby",u[t].id)}),D(s,!1)),i&&n&&(n.after(i),i.setAttribute("data-af-mobile-spotlight","true"))):(d.forEach(function(e){e.section.hidden=e.hidden,C(e.section,"role",e.role),C(e.section,"aria-labelledby",e.labelled),e.anchor.after(e.section)}),c&&(c.hidden=!0,c.style.display="none"),i&&k&&(k.after(i),i.removeAttribute("data-af-mobile-spotlight"))),w&&(w.textContent=e?"اختار حكايتك":I),e&&E&&L?L.append(E):q&&E&&q.after(E),M(),g&&(g.hidden=!e,g.setAttribute("aria-expanded",String(!!o&&o.open))),x(v))}function T(t){if(B()&&o&&"function"==typeof o.showModal){t&&t.preventDefault();var a=document.getElementById("decode-mobile-drawer"),n=document.getElementById("decode-drawer-close");a&&a.classList.contains("active")&&n&&n.click(),b=t&&t.currentTarget||g,y=v,o.open||(h=document.body.style.overflow,o.showModal(),p=!0,document.body.style.overflow="hidden"),e.classList.add("af-search-open"),x("search"),g&&g.setAttribute("aria-expanded","true");var i=o.querySelector("input[type=search],input[name=q],input");i&&(i.setCustomValidity(""),i.focus())}}if(i&&(k=document.getElementById("af-featured-origin-v26")||document.createComment("af-v19-featured-origin"),k.isConnected||i.before(k)),l&&((g=document.getElementById("af-header-search")||document.createElement("button")).id="af-header-search",g.className="af-header-search",g.type="button",g.hidden=!0,g.setAttribute("aria-label","البحث في الكتب والمراجعات"),g.setAttribute("aria-controls","asmaa-search-dialog"),g.setAttribute("aria-haspopup","dialog"),g.setAttribute("aria-expanded","false"),g.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>',g.addEventListener("click",T),l.prepend(g)),o&&o.addEventListener("close",function(){e.classList.remove("af-search-open"),p&&(document.body.style.overflow=h,p=!1),B()&&(x(y||v),requestAnimationFrame(function(){b&&b.isConnected&&b.focus({preventScroll:!0})})),g&&g.setAttribute("aria-expanded","false")}),r){r.querySelectorAll("[data-af-destination=search]").forEach(function(e){e.addEventListener("click",T)});var H=r.querySelector("[data-af-destination=library]");H&&H.addEventListener("click",function(e){B()&&c&&(e.preventDefault(),x(v="library"),c.focus({preventScroll:!0}),c.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))});var V=r.querySelector("[data-af-destination=home]");V&&V.addEventListener("click",function(e){B()&&"/"===location.pathname&&(e.preventDefault(),x(v="home"),window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))});var O=document.getElementById("decode-podcast-modal");O&&new MutationObserver(function(){O.classList.contains("active")?x("podcast"):o&&o.open||x(v)}).observe(O,{attributes:!0,attributeFilter:["class"]})}F(),window.addEventListener("afappmodechange",F),window.addEventListener("resize",function(){cancelAnimationFrame(m),m=requestAnimationFrame(F)},{passive:!0}),document.addEventListener("asmaa-companions-quiet",M),"#af-mobile-library"===location.hash&&B()&&c&&requestAnimationFrame(function(){x(v="library"),c.scrollIntoView({block:"start",behavior:"instant"})})}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",e):e()}();
//

/* af block 52 */
(function () {
  'use strict';

  if (window.afReadingList) return;
  var KEY = 'af-reading-list-v22';
  var LIMIT = 100;
  var items = [];
  var storageMode = 'local';
  var pendingNotice = '';
  var refreshQueued = false;

  function clean(value, maximum) {
    return typeof value === 'string'
      ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maximum)
      : '';
  }

  function localURL(value) {
    if (typeof value !== 'string' || !value.trim() || value.length > 4096) return '';
    try {
      var url = new URL(value, location.origin);
      if (url.protocol !== 'https:' || url.origin !== location.origin || url.username || url.password) return '';
      return url.href;
    } catch (error) { return ''; }
  }

  function imageURL(value) {
    if (typeof value !== 'string' || !value) return '';
    if (/^data:image\/(?:png|jpe?g|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(value)) {
      return value.length <= 184320 ? value : '';
    }
    if (value.length > 8192) return '';
    try {
      var url = new URL(value, location.origin);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch (error) { return ''; }
  }

  function normalise(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    var id = clean(value.id, 4096);
    var title = clean(value.title, 240);
    var type = value.type;
    if (!id || value.id.length > 4096 || !title || (type !== 'book' && type !== 'article')) return null;
    var result = { id: id, type: type, title: title };
    var author = clean(value.author, 140);
    var cover = imageURL(value.cover);
    if (author) result.author = author;
    if (cover) result.cover = cover;
    if (type === 'article') {
      var articleURL = localURL(value.url);
      if (!articleURL) return null;
      result.url = articleURL;
    } else {
      var reviewURL = localURL(value.reviewURL || value.reviewUrl || value.url);
      if (reviewURL) result.reviewURL = reviewURL;
    }
    var videoId = typeof value.videoId === 'string' ? value.videoId : '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(videoId)) result.videoId = videoId;
    return result;
  }

  function readList(raw) {
    if (raw === null) return [];
    var parsed = JSON.parse(raw);
    var list = Array.isArray(parsed) ? parsed : parsed && parsed.version === 1 && parsed.items;
    if (!Array.isArray(list)) throw new Error('invalid-reading-list');
    var seen = Object.create(null);
    var result = [];
    list.some(function (entry) {
      var item = normalise(entry);
      if (item && !seen[item.id]) {
        seen[item.id] = true;
        result.push(item);
      }
      return result.length >= LIMIT;
    });
    return result;
  }

  function snapshot() {
    return items.map(function (item) { return Object.assign({}, item); });
  }

  function has(id) {
    return typeof id === 'string' && items.some(function (item) { return item.id === id; });
  }

  function notice(message) {
    pendingNotice = message;
    var target = document.getElementById('af-library-status');
    if (target) {
      target.textContent = message;
      pendingNotice = '';
    }
  }

  try {
    items = readList(window.localStorage.getItem(KEY));
  } catch (error) {
    storageMode = 'session';
    pendingNotice = 'الحفظ الدائم غير متاح حاليًا. تقدر تحفظ اختياراتك مؤقتًا أثناء فتح الصفحة.';
  }

  function persist() {
    if (storageMode !== 'local') return false;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ version: 1, items: items }));
      return true;
    } catch (error) {
      storageMode = 'session';
      return false;
    }
  }

  function itemFromControl(control) {
    try { return normalise(JSON.parse(control.getAttribute('data-af-save-item') || '')); }
    catch (error) { return null; }
  }

  function refreshButtons() {
    document.querySelectorAll('[data-af-save-item]').forEach(function (control) {
      var item = itemFromControl(control);
      var saved = !!item && has(item.id);
      var label = clean(control.getAttribute(saved ? 'data-af-saved-label' : 'data-af-save-label'), 180)
        || (saved ? 'محفوظ — إزالة' : 'احفظ في مكتبتي');
      control.setAttribute('aria-pressed', String(saved));
      if (item) control.removeAttribute('aria-disabled');
      else control.setAttribute('aria-disabled', 'true');
      if (control.tagName === 'BUTTON') {
        if (!control.hasAttribute('type')) control.setAttribute('type', 'button');
      } else {
        control.setAttribute('role', 'button');
        if (!control.hasAttribute('tabindex')) control.setAttribute('tabindex', '0');
      }
      var labelNode = control.querySelector('[data-af-save-text]') || control;
      if (labelNode.textContent !== label) labelNode.textContent = label;
    });
  }

  function changed(action, item) {
    refreshButtons();
    document.dispatchEvent(new CustomEvent('afreadinglistchange', {
      detail: { items: snapshot(), action: action, item: item ? Object.assign({}, item) : null, storageMode: storageMode }
    }));
  }

  function toggle(value) {
    var item = normalise(value);
    if (!item) {
      notice('تعذّر حفظ الاختيار ده. جرّب فتح المراجعة وإضافتها من هناك.');
      return { ok: false, saved: false, reason: 'invalid' };
    }
    var index = items.findIndex(function (entry) { return entry.id === item.id; });
    if (index !== -1) {
      var removed = items.splice(index, 1)[0];
      var persistedRemoval = persist();
      changed('remove', removed);
      notice(persistedRemoval ? 'اتشال «' + removed.title + '» من مكتبتك.' : 'اتشال الاختيار من القائمة الحالية. الحفظ الدائم غير متاح حاليًا.');
      return { ok: true, saved: false, item: Object.assign({}, removed), storageMode: storageMode };
    }
    if (items.length >= LIMIT) {
      notice('مكتبتك وصلت إلى ١٠٠ اختيار. احذف اختيارًا لإضافة غيره.');
      return { ok: false, saved: false, reason: 'limit' };
    }
    items.unshift(item);
    var persisted = persist();
    changed('save', item);
    notice(persisted ? 'اتحفظ «' + item.title + '» في مكتبتك على هذا الجهاز.' : 'اتحفظ مؤقتًا أثناء فتح الصفحة. تعذّر الحفظ الدائم على هذا الجهاز.');
    return { ok: true, saved: true, item: Object.assign({}, item), storageMode: storageMode };
  }

  function remove(id) {
    var index = items.findIndex(function (entry) { return entry.id === id; });
    if (index === -1) return false;
    var item = items.splice(index, 1)[0];
    var persisted = persist();
    changed('remove', item);
    notice(persisted ? 'اتشال «' + item.title + '» من مكتبتك.' : 'اتشال الاختيار من القائمة الحالية. الحفظ الدائم غير متاح حاليًا.');
    return true;
  }

  window.afReadingList = {
    getItems: snapshot,
    has: has,
    toggle: toggle,
    remove: remove,
    refreshButtons: refreshButtons,
    getStorageMode: function () { return storageMode; },
    limit: LIMIT
  };

  function init() {
    refreshButtons();
    if (pendingNotice) notice(pendingNotice);
    document.addEventListener('click', function (event) {
      var control = event.target && event.target.closest && event.target.closest('[data-af-save-item]');
      if (!control || control.disabled) return;
      event.preventDefault();
      toggle(itemFromControl(control));
    });
    document.addEventListener('keydown', function (event) {
      var control = event.target && event.target.closest && event.target.closest('[data-af-save-item]');
      if (!control || control.tagName === 'BUTTON' || control.disabled) return;
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        control.click();
      }
    });
    window.addEventListener('storage', function (event) {
      if (event.key !== KEY || storageMode !== 'local') return;
      try {
        items = readList(event.newValue);
        changed('external', null);
        notice('مكتبتك اتحدّثت من نافذة تانية.');
      } catch (error) {
        notice('تعذّر قراءة تحديث المكتبة. اختياراتك الحالية لسه موجودة في الصفحة.');
      }
    });
    if (window.MutationObserver && document.body) {
      new MutationObserver(function (records) {
        var relevant = records.some(function (record) {
          if (record.type === 'attributes') return true;
          return Array.from(record.addedNodes || []).some(function (node) {
            return node.nodeType === 1 && (node.matches('[data-af-save-item],#af-library-status') || node.querySelector('[data-af-save-item],#af-library-status'));
          });
        });
        if (!relevant || refreshQueued) return;
        refreshQueued = true;
        setTimeout(function () {
          refreshQueued = false;
          refreshButtons();
          if (pendingNotice) notice(pendingNotice);
        }, 0);
      }).observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-af-save-item', 'data-af-save-label', 'data-af-saved-label']
      });
    }
    document.dispatchEvent(new CustomEvent('afreadinglistready', { detail: { items: snapshot(), storageMode: storageMode } }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* af block 53 */
(function(){
 'use strict';
 var data={"books":[{"id":"novels-0","title":"بين القصرين","author":"نجيب محفوظ","note":"بداية الثلاثية؛ تتتبّع أسرة السيد أحمد عبد الجواد في القاهرة، وعلاقة الحياة داخل البيت بالتحولات التي تشهدها مصر.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-1","title":"زقاق المدق","author":"نجيب محفوظ","note":"رواية عن سكان زقاق قاهري، تتداخل فيها الطموحات والعلاقات الاجتماعية وضغوط الحياة خلال الحرب العالمية الثانية.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRqgEAABXRUJQVlA4IJwEAACwHACdASqAAIAAPwFwr1GrJiSjqRgMgWAgCWMA0jr36DGhEuxVqfibJFXAs2Tva6uuc5obch/r5A7WaaddODv3saEjxuQ2Pt9oVNRTyfUgCpwB+a0zd1PfhEv1IKTY9+h/tiR2NJx3QKnFBO6O0sm6kBxFRhYib/u8vhpC0ZCBOhqUb5lmQGeXbHVtre7DFBTyqCqJW75aU8KrzJEESnFT+wVjmcTzacorU+wBP2VdSftGqau3oSznA47pxdHyZrt+q87GTCEuaAbnEUmnR0EmLWZWZaeW/Uxae71XvpKEThlCmHBuBhx0E0AQXrRYAP7zBHRkp1iP+CLBIj6GHEolWVnyKZlGcLJHy09Wj3DAm5tyzDqJslolBEK00w1v4LN48h3OGyR0PC/jyTZhFAZbNgTeynbD6LSIqkriOB1i+mIQbT7JQYxC8bLfWl4ce628bBMQsFqyOb4ofySGjcYDYo5QZmSqSjNdmje6qqM85wYW4WRyR/xhKThWAzcFEoZlW5OvpEo6PKAM8Zm1nUkoTUt638XHFz0V6cF0V7e3UDyLK6PppH1q1+Sba+4BSS8tI428E7cW7WXYYk+F/7L2Dw5fhLKF8waumxagmgI/4L7yHyHbVATrcMZ0fQPQKaMGMw39drpy73dC8jMCbDzRfFJKr1OfxJsax5LlNyXoXA7Ws5EhFw/iQPkkevCpC2XzZfyGJQoR9QezhikYxenV3NZ2xKuzbwfKljPVA6LNSU6ocEvdgAc6qr0kGsvrNay4uVLnK9w4delBjCyvF81c7vV4etd7xy1SISWXA6Mf8XpWtHW5HdIQeRRxSZ99pdZTsAtZtS/0Lo4Gi8+GnVSW3bq8P8npebKY7vEoBSa//pdm/wqH2X+a8g+KaR8jIrlzZasQh8mWmfv53NdUDmq2LsY5jC6RvXovXl3tzoaJwzdLTd4uoMOtrMLOyFAX/gPRsulCbb0UA5PaqzNlGp/fBkInCvh8MomzK/+FxH3+xwg1iqrugsBzd7UfcdRMahYvMOIXYZ9mIA2v02kX63c7XwLuI0eAy7sYu1WVI+uNCTzxwulaql3C7LKt43vvzAc+fZPI2IcYS23VJVWJh56cVJgIk7A1jIZnQgXeZM+J91/zaFp/Dci87Yob/pH5McCdJmESpyfTPKyMJGjL0DhpPqwd9RQjrdroKYvLQ3Yi1TXpmZDLvVFYiwCUj+/RbK2+2pNUtWYiRXjdAvdOqZibZV74dURpA8Ydn1JVr0ZTlV9MXKwMkmGlk/Kq6w/5Bl6CCNb2/pkgPHNeyQGDX4zbuGoou79p2oD3OFyev5VqUoX7PFeJdquwUwBLgjfKPu8cdzFEeC3tMinQLJ1AYKP3KLl45otS20UHB+aYxiNSg+Sqaa05Ndk9D3+dPjHgsxs9zRN2Xkn+WFD6NetNET3nHV8sZUYk8QYurS8Sf1FRQmJiq2r6GfbVdVrcD5/1i7GVGwyrp5UOvqwrnrW+UBuo4mh3b++2TNSx2QcNhxRd2f3LCogS5Qf/Wm/ElVzUdI/rXgrmX7FqFKxus0nCOOC4ZiiWd21FJxv/BGAA"},{"id":"novels-2","title":"اللص والكلاب","author":"نجيب محفوظ","note":"يخرج سعيد مهران من السجن ليواجه عالمًا تغيّر وخيبات تدفعه إلى مطاردة الثأر؛ رواية عن الخيانة والعدالة والعزلة.","moods":["mystery","social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-3","title":"دعاء الكروان","author":"طه حسين","note":"رواية ترويها آمنة، تتناول مأساة أختها وما تثيره من أسئلة عن العنف الاجتماعي والانتقام والحب.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-4","title":"ثلاثية غرناطة","author":"رضوى عاشور","note":"ثلاثية تتتبّع حياة أسرة أندلسية بعد سقوط غرناطة، وأسئلة الحفاظ على اللغة والذاكرة والهوية.","moods":["social","historical"],"coverURL":"data:image/webp;base64,UklGRmgEAABXRUJQVlA4IFwEAAAQGACdASqAAIAAPwF8tVUrJ6SkJBYKaWAgCWUA1lG+ex7uKoGyz/jGzY5cGliaGTZEopdwEfc50BNmtlsHYnOlff9T8KN9/fI1bHLLrOGnjIcFYjIKgXRQ9H6k62R8I9nn5eH7o6Da/dESlyh7nDoI775HUZKZ+bkGlYAMVOLKgJm8fnVo5nfhBiIk0wHlgsHv4G0m9x0KR0bRyvw2m/qJj6bYp5bUy0GO6/cflnMzO1wl/0t+Bl9O6KCNjxDdzTsSX9ua17aDnwAA/vZRlc/PeJ/ii/F7XQmYYsEHGIFw8VZMFzODjuO8C5CYkosCOCeOKejIQPJxBelCu/U6dTG71ahxfjf5vQR+7lLCyaAJfh5qE8JRUVFLpTwZhUGkNLYdet8rP12RH6Un6OidpTnJDBTDNVaFA9tGzLTsoWNJWWzpV/DKLaQ0oySY5XZ0G57mGzttjkNix0U4n16Z8dQf4BosIjLZdvZYabJg5SDz12sQxukUQ0PutrRM3+fS25jQpiAMVbJJrCwY3mVl2CvHHNtmXtgU5GCxSYLoJ7M81N/G9izeT331++1ZFzFI2rksL4Se2YFvWOc/6BLvZ20qK6PAW11Rh7RQ70NiZZbyz1EjxT3RSSPmLtUEaaNGq4ovn4CngM3zwc43rYvWwWVdr6qM0XjSbekAB+wAnmtHwtlu5eiocLAEMdjHXqK8BdtOzoFeWbx9fj5zE7am4TsZgy0+oH8s0jpZCOl5adDVIr2nmTrZaDKE0kPv2jSSJA7E/DExvuMVJ5mqj5zabULR++lSw/tFrfUOEy/tYPp04XfuCE6tGuYVaY6+PdaUyG/X8JefS5wX4Dv91xrIAA4Yhal8ZqoSorxKboV+uMCw8lccA+WQfooG0Q+BRJ5baAvN3JHTIJPeI0NjlFISmJ0/AhpWPL0w2cbHOg9qqSzT6y/oi4E8zGeKBsOO1iFffSXrmXVj7vIPkbKVbmS9cjB+/+8Uyiawui4oLWpSoKw518FuuQzv1rK6rIi61kC0rW077VEpZ1LLpvzodf6KS47oWQY2VwiZu0NB38fdtGuDiL6z3HYpwRamdu9TuRrqveOZcuw/XCAEALXGHiegqenTmss/ZV3P3+Zlo5rk5HEq9F6eM3tnxY10k4rKKKw2qTXFj9k8HJuB2pYSjqNDabZ+yzzsh+vEh82rQ2188tpoI2h5bpcPrB/tcqvMovwrXBu/HxpLvODmfqzzvq7N5vn8y3boGtEO4cQ75tcQQSkuXmJaznYVAObycVSFtfG9CVaTpyaXHYZ9BzAYB2Bb9z0BAMqJ8BKlMXXhJLY99hVX3WtHG2O+xJuQzi9ttZj1h77NfgRBFBxf3bY8ww4tgJmKIuh3lYbzzG1O9A65u8fhsTnyeuh+Vpxq+Pfq+4PELBp9F41bVQLBtYzhA/ODH/MHcJZtwsEZOL4vtOt+GM75XQG8e1XusP+2ZjhR3NZOfej+0lS/Ckl2uOUAAAA="},{"id":"novels-5","title":"الطنطورية","author":"رضوى عاشور","note":"رواية تستعيد من خلال رقية، ابنة قرية الطنطورة، تجربة النكبة واللجوء وتحولات حياة الأسرة الفلسطينية.","moods":["social","historical"],"coverURL":"data:image/webp;base64,UklGRuIEAABXRUJQVlA4INYEAABQGwCdASqAAIAAPwFusFOrJaQoKpMbuWAgCUMSCPTAb7rh+ttAM3ezfHD3wy5NPw1IarurRAPWBAyn/JkGuxjI2T2BEG0irgvy2z4sECkM6uVbYiBQtte3FMdyRLks4Qx4fobg129AlumUD9D7dfQQk5INWdo0y9aU64aQEU/JALzxIS/Qq1e5/325x7Ii2mET7OH+FVQo5sm0rW8UUnncVBRiFwWSUOPS2Vjxyp0sWq0axOuoBk+wcZMig/GORcDlg75WO70QqaezVE5jHqmtD9Fd2tdmnyj/YJ4WpsvN/XBwgAD+85SHLOw7T/VvFe3JTOKtIIPCcKlZsVwDLZnKqLHtdVH6xeG66mubIOAtjcGQFn5vhie/UTj31aDhws0BIpv5NcpXJX1owpXN1m0e5/McsoGhePLEN0WWcF0Y7uNjgHi3OXP60rORfbvAK+YbQtzlfwurTyCD3mlzN1R8VMESfSsOV7qyV9m/cugXA/N3qf25hCKsTE1627/lAM9L3lqwKe8OH0mGLC0Q34bqTtWtY1q4fhAUCMM7DEuay/We4qmKgxTBahkotyfEU5SBVfUn486BEqhOuYNHBwBsAtpcoAfpGtdSBrX7o4pToKypV76yvEw+KwCopCLppjDrM5JzIb4Sgr0xclejB0kpbmlCXepIabI3RTHoW+nn2XUewgbsVAT7RaPYof+BRQ9K4/bFHVtjI+o2KKdDqNHbRtqfXA5p9C3iV6isuWVhJc5ZOdu/Pz8ordayCg3buiVovM76bPaa5IrO35TEcqEDemVipQl9qf0BB4yo8njyG1CdhGBrX5uq4tZaqSbmmFvlguI6sZstK7IqTHDrOxvdvInMYRwxRaSU1Z0fd3IOVii66aKgfWusBLs0ymqzmsgQStPe9yg/8Lig5AmatDRW2rW+BjFe4f5kmJPwjHlHAtB6A3NHAzTExmnuAbNAds2ENG9X6gng0rlvXq8MLa1KkjWMoLu3ixGFkgvhy9kmEuYX7pk9UK+gvrJm+2C+vDujRhenQpTECHJR1QPDqQbcQ6ZXOz6AV+sDB4d6TXPsKrbjpXM9CtcWwiIEo1GaMrAmrfa+QevglbQaR0lmEP+pqwHBE0CyRPAWOI6iRPzGUpwGa9qnq2TfCBr998xeSl9fT6q+ymx7MxE8iWRNiUZcWyrRsY0iyyRbgtJHcSOAmMd+ri7bwBZRkKrxMGqNJaeAMH1j7MK1w+zY1d9RXxjrjYyeEp7d10+keeBp1n27qUWKuA/tHfu2bFGd4cexrWFK14C+kb2ENWUMwm/8BQxaJ9zGKa7Oa87yFdo+wBp1Ef4SRc1YIAtSOQrdvu6biS/OcVFrbvgd3FikKY0HUksZA3Gai+H469g5dz4HavrxGARKUmNCzU1lG5lQC3yuwLnUv1dcgMv4N4orj565JHE1tkGJOUofbwvNSKuaMMlF7Rf+bVwAVizKiKJ4u0sMwsu+qrVrYUAGKacXThaEIvPx3HGTGqQUg7tDxFvP/fJNhh9uMk2JKiESLVPPcHkMkG4WE8M7sKQ5RCH8AjAtcw2Gwc63PyFKyZAN1U2x/ytgXWsfrQx3Xfg1kKH6ccgBG0pKw+TwWRDzO4nuWbhyv20h5FCrP09axbesaTw/AtoLRiBMbYQAAA=="},{"id":"novels-6","title":"ذاكرة الجسد","author":"أحلام مستغانمي","note":"رواية تجمع حكاية الرسام الجزائري خالد بن طوبال بذاكرة الثورة والمنفى وعلاقة حب تتداخل فيها الذكريات الشخصية والوطنية.","moods":["social"],"coverURL":"data:image/webp;base64,UklGRgYDAABXRUJQVlA4IPoCAABQFQCdASqAAGAAPwFysFQrJiQkJXYNMWAgCWUA1SV/vDj8+x0m2+mLvRLULdCsaR5sPPweFt277QmR2VACPQPoo1gZh5kcBq0noEXBaepa8e4wy0XtNqVTIZhy79/240J3J4qmySvQDISLj733TeNij7d/vqQxgXppIU4O7iHMaqC6wuYI7ETXB/8GjXfFYDuinjL7MbxtsMyFuVbPzPZjT4CWooJrkOX1v61h8OAtXECCAAD+9NKOGTe0gLPtVwuek7vGO+soVm6CbLfRM9HjQrZFhRnP1bR9Or0/hCKzHj9yJ5MtZX9OjIFFaaXt6LhyowswGmGgxV+1n8132ahV9baCfkE4wLq4TXEaJFz/BncmIrIqDsypTnlhLf+O9jP36VwwEUVdUsfODd8YkaO2NtrHUAnspCf2stCm6xna/x0A28x6HGIsgHK/rxPWpQHqM6dXxy3yW68UO/IQgv6mJ4poD+JYUn7ZWnWnWSBLvsAIrH8jJxBMJdI2loGG7JICxOsBSbz7zvXkrUECFKCDvCS0sjCOSmuKxUSH9SmuYBBLcd7SVg3t+vlDbxdY2flZpaSyFGBRJuHr0WDESsFJ3aoPzRjRNs77iNvhgfkqDIqhECmPGLbSLxKSX8cUP04AKZv63BD1As2kzPZHhH4rGaEkbU1gyL0bFdx7MQTrwomK7qUSuaE+43vNfSDw8K6mINT8YSmVoglvqW/WkwaLYEfSvxT7dcaDvI53nPwuuB6FP4fszRl+V/e0aELP5h6o0O2hlAAQQa+A4dOvlaIU75SDiOba8oyl3YcFxs8mZ2pX5KUdAD2c0+kcBnPpWfz8eYiQJAFJs50F4hCpapFvxdZ6bBujBy4+09fTQr8ffnKPIIJJHrvgNhqeeqxyNvx5jnDOCqMAEYP+V/vadd7L9oW3sBN8GOiuLBF9845Q/HXgmhdq4eCbb1zIZEZFF8dVE7F0yuGyeShGj0p8pY7ta3RZN0LqdYMnyhPP+kMwnkq1XehG+jQAAAA="},{"id":"novels-7","title":"فوضى الحواس","author":"أحلام مستغانمي","note":"الجزء الثاني من ثلاثية أحلام مستغانمي؛ تتشابك فيه الكتابة والحب والخيال مع واقع الجزائر المضطرب.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-8","title":"الأسود يليق بكِ","author":"أحلام مستغانمي","note":"رواية عن مغنية جزائرية وعلاقتها برجل ثري، تتناول الحب والكرامة والسلطة التي يمارسها المال.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-9","title":"رجال في الشمس","author":"غسان كنفاني","note":"حكاية ثلاثة فلسطينيين يحاولون الوصول إلى الكويت، وتكشف رحلتهم قسوة اللجوء والبحث عن حياة أفضل.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-10","title":"عائد إلى حيفا","author":"غسان كنفاني","note":"يعود زوجان فلسطينيان إلى بيتهما في حيفا بعد سنوات من الغياب، فتُفتح أسئلة الذاكرة والأبوة والوطن.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRoIDAABXRUJQVlA4IHYDAADwFQCdASqAAIAAPwF2slQrJqQjKZKJ8WAgCWUcAZoHu96SS3eaAN4WXGD0NKFGlQZwBOyJZm1AiOiJbTpOtKwenHfys2TgeYjmSrTXIa1xYKHCYwgC53ar9N1hkNxgmEqJ8bxEovXtWMGHbUIrXvrtTXh7Zrws8vjseqDD7u1Q3CsOIXRlj/tK8089FEjC8jyOOJYIEVmZKW3fr8be/fBJy0HsyQl6aZ8dzLesP67U87xtsIGUxqrwAP7zCRgZJRJ41zr6AmymEKsqHVQKDQlmjXo54eoIUPllHpWqi4pwphe07yx8UltzA4A3+xXwni+yqJW8dtqhIJIXhVKSRhmLyVNzdsy14kXtt6noUn4pVvIp36zJO7wT5OePfoxcTFKM0JhXabRC3MCIWcy1hN5WpCoIE4Od1Pxcv0q6dkyYgdLZZThvv75mpXOZ5uj9H9CX5E9ehJ7DQkbWArcHgWfwjBoxVRlMNnMfNhxSv2mw59ILwuDYJzBvVpPnm7IRkED1Omid90zZVZsKV6UIf+DCcjEzqJimGDtryXooSz7kX/SWjNrSZVnC9fISlpdl6tUAWkf4stTe8+pGWpgLUoAdAWZgE3rxArf1o/WkVRBUk70qJl4jzAags1Xt0O4RFsVtBTvB3r+nsyiwPdSqpSAEnOotoBVPhlkNJ1kEt25J8UddKH1RMHhwOg5ZZhM66a/BqS3MvBNc1/MtQH/RBXoBo2JaGbvoUHLJzwiR+U3TphueBxVixZ0oq/GnmJGSwMZq03aoR/RutsItKp653SBZt3JP0Wh59Qjgx0ctBWN1TjJeF39D3+3LDf12n6yT7bAPmnmLlt3QPKbNjyDfO2CpENUPSiqCZh66KYX+bwFKGMm0jaU9fBYCi6X6dFDCbjXgIc7bchtNa6kZniIXwuL2sgxYD2rSfRNYfCgAsDdIN23wKyJDQPV20y3Ik1jkrQi88FHdR2jnIzIjILbJNQ07ZEDyBwh7S80Y++6shGocB3jsSMvqKO+0yAyZMD/BdKzj0miZNHTPB1O/Ue+kM7j/yOWL1HQgt8VtNyKwrNSPZ2NDIFzkVZZD3d/fMMKEmRAte+xc1GwkomACLBDjLsIktdYFrMRQhrQtYa6/47E2fSQDhMxBXiJbPMsXItnXLL4V3NEJ7UghKMVA3IThUtvnQjOoAAAA"},{"id":"novels-11","title":"يوميات نائب في الأرياف","author":"توفيق الحكيم","note":"يوميات روائية تستعيد عمل نائب في الريف المصري، وتكشف المفارقات بين القانون وحياة الفلاحين.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRjAEAABXRUJQVlA4ICQEAABQGQCdASqAAGAAPwFwr1KrJiQ3qVbcAvAgCUAaYTtJN5ZJbSzu+eahlk/7735lDvrVqANYbgPviTgb7SA5g9SLLhdIIL+/mGnvs9D49qAIWTENxTm1GYnN7wbfPCOndVl2j2Y8M6b8GbozMr45iBOjCMSpV+92h7/yiUrRiTEwhunHD4ru5fM6RaI8b7tOPjBGqAKNxTeeJb6elNW60+VfnNg8h2K5gYukAW9hU534apx+7VJgNkom1a43aucROHvp0jc0xKUnoPQ1OJIY+SGJc3BAAP72zv1jzwqRcbCdggpULyBop5aUj1K+i3uIS96wfS2TVZKxEFRsRUvmED5GFf7rgOB2F+Q30JxEZqvC/Wg/WRE+umI2rwzQ/UybtpLtPjNgVuOFRcjF8dadxU0OpSWhIVzwz/jTFNqH1TXKWc7O3u6dPcOo4poMCwH2A6dJfCmF0sd1sSu/sr0Kh/73dRBvQPWOImZQI/mYA7Zv6pXQ+EqMmlsG+srg9A5/YO0IiXxk3S/sQ1O/LL0aSifH7cc84lA3E0Y6Z3DhQsrQNgltOUxRngPdXiUkoRaWVD4yXQn/tNuCX8ggOvtXBSN45ZHCl31bj9kxwVklld2+/8FvbI8R1SdHgR+43sBYpEunfKzuSvV5UTu2Tt7UW//Sr7QWtp8yuaRzzpoDzl3OFXcs28JdU82v8Z5qN9vL1c2gTgUR6bobmp+d+ttIQcTZU1y97MaT3tchhpsQKE1yGqUNWS+n40WS6heWbhX6LceRLuRLkztnY2vaWZ55QLsmZC/yn3R3NH/UaSBO/0lN7FQr7aj4y2g3QlRfgEuzKLlrCyJNyjpJKqZRETl+q+M8MjH65VOC420/eSBc27WRvTW+37a+R1sHwUo/N1tTEkMmRfLccM8FlCKwZMIo3+wcWpuR0ZgtRFn5+QsimI3T1bSFxBwZqYVkSZhSJiqVnVH01SSjJ4cYdVLsjuH4ZampsNKVaCDqvBZ4R9hqv5yKD4QrdAlTlI0tEiKCCE9TN2SUHZCTOkEIlduSO3UAu5JoZKI0z5+LAmuCjwV/Z2FeCaufLRULRg3+VR5uDCPrG9z5VwgJXJMcCqWJyNdTuS1uACUwBxTsbN7hCKNBuHHd2D+A1cbiZCuDBhmA747ghd2rTDy1pJvnEEIwHU+5Mbw/zVvLeTwYvxFxFXUCzuROy3jHAce/p/t2ho8IucKun2HZyDzQX/uqGIAqhaDz4OohWsDC6FmI/TJtlIQ2G6uPddLY2eHAGIu1cCmyHIqV03VURLgmkDeF7xDRky8QdlL0YILNode9RKYhMwQU5bOephlcQuZ6/+744YQAQGbmk+1kcqWatoHvx5CwoxAH5VpCYEAguXhl98AZEQt6BTcggAsk9gspv1lgBQ3bvX1AucrbCAAA"},{"id":"novels-12","title":"الحرام","author":"يوسف إدريس","note":"رواية عن عزيزة، العاملة الزراعية التي تواجه الفقر والعنف وقسوة الحكم الاجتماعي.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-13","title":"يوتوبيا","author":"أحمد خالد توفيق","note":"رواية تتخيل انقسامًا اجتماعيًا حادًا في مصر، وتضع شخصياتها أمام العنف والفقر وغياب التعاطف.","moods":["social","fantasy"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-14","title":"الفيل الأزرق","author":"أحمد مراد","note":"رواية تتبع طبيبًا نفسيًا يعود إلى العمل، فيواجه قضية صديق قديم وحدودًا ملتبسة بين العلم والغموض.","moods":["horror","mystery"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-15","title":"تراب الماس","author":"أحمد مراد","note":"جريمة تقلب حياة شاب يعمل في الدعاية الطبية، وتكشف شبكة من المصالح والفساد.","moods":["mystery","social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-16","title":"ابتسم فأنت ميت","author":"حسن الجندي","note":"رواية رعب تضع شخصياتها في مواجهة مكان وأحداث تتجاوز التفسير المعتاد.","moods":["horror"],"coverURL":"data:image/webp;base64,UklGRo4FAABXRUJQVlA4IIIFAADQHACdASqAAIAAPwFysVIrJqSjq5Q6uWAgCUG4KLhmVKHGr2ivPTCi29Higer1ZPc/cb+VrT0d0ArR7zOo7o9NMU8PYF1T7JnfX7ixIdzByVrb6fClKmkS7mR77jFHU1/mJ2kmXS73ojs/k+n+hdHjfxcBqvF26nagcr7D8Uuv54l+bf8YPQ5f9of532IbcYtlDjKqjjEKM4FnHg9aOG0tpPdp2a1cy5NEX5xX5Y4TBKG/X1FiLBPXcrWltEg/3FSt4egsfIfhTNpFCMuGLQ5jZws3MYz/b6/5drAQ4uaEAFHQBOvBgz7MUgOLFt6ggAD++E+0n/wFbf6swB7+VLFhDPCnXCvuvUZlf3PrATycLZ4MlcKfDUJWjf5Vhz8TqQZeBZhKSvp9tMEWn4UGV5d2erat8Mr/4TNg7fDTTwFbExMHCuozQKrDsr1PovRoLXKep95d7o//pftmfo2vu34FQWcv/2QL+rmJHvc0H3oRaNfb5FFiMXIMxNSLj8XrVY3dkek2eWuMlEPLn13/2k2bv14Y9KEmnCbpGd3Nfu+uJ37zL+/mHKCb3Dk4MvStvPQdeJ9r1xfv9ORHc6EmNNvWSI7/URygJ0ZbcBqP4hk23Mny6/z2Z5QyeOr4OWryELbspyWLMo77/KYRIGWtmrSPb7vnnypIALk0ZAZes8wP1CWweN3TsjkyrGmX+TNYv8fWkgQqT0FRkqvzq2qeU0yU3YkN4MLFK4AQoGjAp4A3SuH7bb2bZ/k8Gj/jehnS3pJZpc9ySdOvEz/WdyJEydYfpEeWoI4Jv9AJ/zvtxQ468cWp1Y1yuyP8p0awmH7kkgfJTDNwVC+zDlOAQxZwR2GBhTS+I3qhEVVQf5CVXYG+cgSFP+lkBKo1sHts37uhUX40n2YllefbpinI8EyVW2qtJGXUTWJc8nQwHrqiDeBzve2kJbw3I6lOQFXawiLSkHQ/RxBHYu5BkyiVQMv9y9Jb4WYxT0jKZjw9VCBTxx4hgtr3eSnZ2Kr8UkJDUnuuaVxjBPA+E9vpDC9NtmAi1S/T26VraleXbgafcEKAW3F8sI7OqmMAHRuxQdluv2Q6ID56XyTHHygBi913I4nrUE8fX1LyBoCfp1MbXgWYPW/SIiDiU/cd9jQWUFVHf8uAbaWex69Ye2Q34M5X+dfWE3P2ccV2oeOVSid8Z5lLt/hSURS/aCPcFQDXA4YfZRRwPWuDwJ9157l6ael9ySFweYXwYFxB/y/LlW47iRG7GOynzuubn1wrMfRP/g1xzouNeSz9jXfAKtvfLbCwd35+Jw+bF+Gd72AHBFhUZQbrg9L7UcX8ZooKZ1OeGWEDz7zKjcvRt3oR43mfM8AtUFhQqatdwiG8Pai/ZK+Lx/xYqNmqZOZJy8jqtrgDlQVe8IaveoUV3c95tlUgLM3ExpJ3c5J213k2+3lBibsBNjHr9elCaG5/pD30LHDvlUsWfjrc6+j1DfXUZUhDZrkuzx8n+gpgwbYWB6X+Oi3TZlyKgYaY1tB/z22oQd1s3owHCcuDDgp3nO7zLchrbGSlPK22gr50YJO1waStsQqPUl29l/8tFoFZJPUzXK4qKTWmroKqA504GFdU8e5XpLLxxzA7P7mgzIWJ8vECcvYxUh7WpTWUYReUv53xay0A0H7dP2wO8opDAjBiq9YlmdBuAyqiYFo9RCNKcqXjOgdahULuSRiEXgY7RtbfS6g0LwecZwCOSXHWJKy2yngtjlOlLvVU+ctIZXna8Hr4SXzYlCpy61M6MWnemt5hbZ0i89WWr96ZUS2X0X0zWPZVUOmJ4q3MR/ENv+iK8H8HQ6ORVbHTbIKpNxIR1iZybaWqeg+LBs4ZcyVIoro9deSZIfv2ahgBtEAAAAA="},{"id":"novels-17","title":"منزل التعويذة","author":"مروى جوهر","note":"رواية رعب يصبح فيها البيت وأسراره جزءًا من التهديد الذي يواجه الشخصيات.","moods":["horror"],"coverURL":"data:image/webp;base64,UklGRuwEAABXRUJQVlA4IOAEAABQHgCdASqAAIAAPwFusFCrJioiq5WceWAgCWMnAb8id1OZWnvQptxOdx00sGUysuvueI5Attx9F5JbvNPpFV2LUCPS7tsJaTUcV0hgoIb8ug5Y6wqIeEHnpObbfUpaoV9ciPCU/WETyB9+Iiamplz6Ji4KBc6fcC+WRS2pSjZsXHCTEX2qAcGr8GGhLUGAKbLB2cYY7Z/522L6ofQLRfFffUhqU+VU52HAOALy5+xVhPyKvJidNKA3yUaCzj51BfQPchlPfqcY0h/B1LViEZZ/O8MMWjceryG52rLnnyMJlaUs6IZFjostDoJyEw2M93iWS2r+d9oJ26LAcAD+8/e8nzf78jszPmbaCLgxIFUI4IXCF/iHZtJ+/vcFGEe0pdaGYC02bvu+ikKHu24in7xRIjOJN+OYoAOmizGp91IQuJ1Ne+pcPsFpKtdK/9SQzQXFJoXiio4au/4ne+f7gwlFujMYqr7UCvr1HFA2Ww5bIEo3jx7xsOP+fxg1Yn27lakhWBUeAZnuv1b/aeedCuNS3SDc4kvzJCl9nR0gGGPFW/F8HN3nLsy3lnJUxGSfAT2P/+SX4TYpck9+oEBA9VZhzHOm1xkz6W8nQ9jNgP0BTq10skPtFuMxT/Sk6CTUbVwAHKZnGoUtFTwvb0oXlQq8DlN+rPNIr7f3GqwRdwja4RAzNkiHt+W913QUWuBXjq/EjqLEMZbzu4YZIZobTmssr7ZnzP8EwQ5Q9/lFOnot9l7Z8PEliJn/YUUei4Xc1/OeomPsn4MjU0k6kgsQnVhNl/JcOMvqRWAp3+2EHUc/nrm874wjG5G6GB904LVYhgjPdrEHYorB+tHUGVPZinopQYfWKeZEkb745JJi1QTgX5Hm1SMtaj6YYEOHy+qeTqmJVm3aHDH9XOnfopbUBsra4QvuHFmJ69xj3rHom9miaT4RSmaF3Hsj7HsTJzfZ+p6dGJmFDro4LTpAN/CnpecGGehb5EwCkLXrArr1mQIBerie4yXlwQq16FZqflHMSwSaVTtsmKs70TEsdKySILp4ADHmvjm3+K4QWPNSz17IFSGyaPdB7VgC7SK9hUNYytlkCdHJgUQGvfF+mG/PnNmoqLkibVW3sGGgnELZVhW/ILL0mCINuq3t2fI9XRTFQqOiVaW8w6IO5ptmvSGJL1oNcENRMcM4Uw9YwmS4ZyJILPaSlix/t+mK3jCUOlfKdNzmQcGacQ1zZ1MboeCtwUTumDBkwmv2E0zaFqoumOpjmDwLXc0qlyVw56JxSjZrs/VUImP5Do3vOyrsMYZN8+bbm1hfQssQZmoxq0mGRyVTPS053rAGw9b+cvMOMqkr/1FGSrMcVaJpDFP8qqW4FhzdqhefTkPhSqcCeABquYbfxc+NLmsgvNvNv6zb1cxUyFgC9YWJi0AykyegFT8OpIo5G3fWHpbRr7eVH5B/tU6NtuxW5TZxOMy23Il3F/6/EyxKkFjzV6iX+lkdykrTo0/tBbVXNxo+l1YT/794xxMhpeUN/Dx6wNpxQHCt25XUpIqUs0SCQ150KphOLp6h5LwF86J5/4h0cJt7pAiWy7UM5r8QusrRN5QL/mJPSKt4sul6hMvSMssBE+/uSOTTkAb82Jj9t1w0DiLdjkZLX04e84sf52l8y3oFrZrbYQ4AAAA=","reviewURL":"https://www.dr-asmaa-fouad.com/2026/10/blog-post_17.html"},{"id":"novels-18","title":"القربان","author":"مروى جوهر","note":"رواية رعب وتشويق تتقاطع فيها الأسرار والأحداث المخيفة، وتتصاعد فيها المخاطر مع تقدم الحكاية.","moods":["horror"],"coverURL":"https://img.youm7.com/ArticleImgs/2026/11/3/221435-%D8%B1%D9%88%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D9%82%D8%B1%D8%A8%D8%A7%D9%86.jpg","reviewURL":"https://www.dr-asmaa-fouad.com/2026/10/blog-post_948.html","coverURL":"https://img.youm7.com/ArticleImgs/2026/11/3/221435-%D8%B1%D9%88%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D9%82%D8%B1%D8%A8%D8%A7%D9%86.jpg"},{"id":"novels-19","title":"أرض زيكولا","author":"عمرو عبد الحميد","note":"شاب يجد نفسه في أرض تستخدم وحدات الذكاء بدلًا من النقود، وعليه فهم قوانينها ليتمكن من النجاة.","moods":["fantasy"],"coverURL":"data:image/webp;base64,UklGRiQFAABXRUJQVlA4IBgFAAAwHQCdASqAAIAAPwFusFArJqUiqxUc8WAgCUZ3RQ8sfSgKyZdeI2goFW/5WYAqbMPjxQJfkiDXfD70yGjt3ir5d7jv4SbMoIiQ+AQj2lp5qdn6DK2dFb4kcwfdShCg1tIWXEDB1vye+nWo4YhU85Ck2ob0fEXPhLBzvgNgeGMHFevuy6sKuzrfVNms++pBvH7Ifp73vkEimSr7ew7jBu2A2UXDjJf/TlAyVX92+mbmlDKNX8IyVK90ZdfsHisRukM3XWrTWi8cMjgv5moi80Nlo1t/KypQMN2ZtF5W8oTmlTwKtu9JuSEUIbonhLuRREVvAAD++bFmL/pUaTd04i6I2uB40Y4YaojsEy8t9lp3qQxLdIeag2KgauWD16vppAvow/QK3kDXnxsR8vI0EYNepKCtNvSJ8gHw0nXIoFDbtZThAigyJhLtRp+wqfhbYAuHqupScoxgRVnPRhWlYH8bUKHsHQI1n7fIjxkCUPBjzEqaZvYTe+gXdx0gJdXNpaIhmJs2VcO+RiU8deqWBZVRw3eAIfauYUUbmKzv0YLbunHJGOqGqBZ0RgcIZks9zpMpirUX/QoQA9xyu2SPK1tuDLpMZyaMQt2qCQXvXYKTTIRQVvz9ohUDVl//OqY5Qtyup62T3hLdOYN1wL/Epb1NzjSztm9MVC+pEHSV7XmIgc0ggPrVWyv30yLmJtX0qNTG2zPVZFtDtDp7EU5FWagzZU06oq+coexeSYMuQMKyWFZykpF0LpwUyme4Q36U5JlpzX4MBpbobrmSss+KuwEQAygBdodtPd582oNWmSe4huq5c1AMb4q2u6SivM/rJD/+w7x2ycNMfDzyi/Swjd9ao2yxUtEXy8tXu3q20QShb0jWv29K6OCTbTxFDw/N+DUoAP2Yh5Tu9SnfBEVY2/jpEuT/jcAX0yeVpJjpGLjSqb1uyz5S0ahjfZ3yi29nUNmscHSiFNsj+DxDFLcdf4/mlI+mU8ykKzMVnvxVVQNKSRpvAwSqR1Zc4sFgt7KXHjth/WGEtT+EqIWvWzRtJqXmn84tIepbejy6rayWM2NQIh2pOM8n7/dDtcvbdzxxioxuf0GdR0dujaWGppRn7WL7cr/KTEL/1lD6k320yGj9OwnFmE2Avyen24Z75YdR2FPzDtRrgHr1cX8KBwdpLki9GIhp4M7HYMegkEU1YfAVi6P3FKIZzyHwM1iKoElpyeBoMRXm/kee7drL2JO2M5Vm2zDJ83xah/E6pKQRUu2XyjJZsLQc+fGsndU8qrIx9VEWPVgwN6fjekBJLtsFJTd+LDC2v363VzLU76UhltDA72LQ8BfYqzAlLTpUQxmnLiAtIA6DbLJn1omDbURdDt6oDAwQWSC22aIhqoeh2AJVQURzkl7Vn2SnVkwLnI545VOcg3dbVRXIUu55uz8SC6NmHhgurGRB+39XXC1bP/RFTCjO5jwJpOHx5C0nKtpC3NlFS37gsyKZRyho8OC8FJIfvU2doRRymYC9VFDZb/WthO2oXX9snLFYCDxmRavdUEONXSXckBUnDYvRNqfvoIH7MhKytPxE2HSk3hrylQXTo+5/tyFlYn86YZ3hmUhCIzZ4SXlfnIkrSQIO9jx45HtmtgZQOc+j4mb7AhTIK5CpyCQaGOFuBEqB9Lwii1AvsdEf4DZYts0onhAVgFjHyA/8VJdXAJjIUwEKoOSSlwL8O4Sr/ttzAwOaAvZYzfa55GrjLdv6XZAAAA=="},{"id":"novels-20","title":"قواعد جارتين","author":"عمرو عبد الحميد","note":"رواية فانتازيا عن أرض تحكمها قواعد صارمة، وما تفرضه تلك القواعد من صراع على شخصياتها.","moods":["fantasy"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-21","title":"هيبتا","author":"محمد صادق","note":"رواية تعرض مراحل للعلاقات العاطفية من خلال حكايات متداخلة تجمع الحب والاختيار والفقد.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-22","title":"بضع ساعات في يوم ما","author":"محمد صادق","note":"حكايات أشخاص تتقاطع مساراتهم خلال ساعات محدودة، وتكشف أثر المصادفات والقرارات الصغيرة.","moods":["social"],"coverURL":"data:image/webp;base64,UklGRhQFAABXRUJQVlA4IAgFAAAQHACdASqAAIAAPwF0rlErJySiqJadmWAgCWoG+ByjsTzrZ0gJsn+j/b43daoPR5W6YWFuCn5JFIWvz6mP3uIPs5XSc+PXREj4/dB+/etyTjaFq5jgOuC3bSV9CROmBMqoqVwBQqin6WNWwUtKEdpNSDYLh+s5nxHZ9y8EbkTzYnLYI+VgKFptVL6H6zyAVAU/tWKvMOu1ar/+L/9hqgNm1cnsOQU0w0Q6BePOfqfEpc/nPfGVgZQO/I0FMyyjHhKOyHZxDb4vnbE8hzQXnk0v0WdymIF9VgqB+ei/mUUoAc23iYLyRvsZUAD+8GVhXrLrzJSdlyWK5AmaYTETFgop1snu4GkdGLEbK/2D+fbxeYSNPJu22pj/q1H9OxvcXXk6W7sAeB8t8kjAV71AxCuIskmq01sKuGrf2Tuae3TGEYu5hrVfK65b0S9PBgs8ijLi7+SIJz+56L2dOzkVyZO/3sQx8SyUjp+GrC55k9L9rstCn/I8A4G7/U5Psovwew/QSYVn7pyT8LF2D4ydb1xNAfza45BLV12aol5Z8JY61Lc+DQBuOwMUXcM/REv9LDrcVVSYReACEHOTPIJLMK6H8a5uPTWE78skZYSzIUgOYEg5Q3438XV2QY55Bz9+3BSAVYSK+NMbx8Tz07RR2p82Onk/xyPtUuser/+y5v17UzLL9ykwau4CcqYGETv7bwK+KbUUewFXUkz5DblspObcuuMmvyrEIbA4UTzBJzrEIs4JyMSrGg16nww6d3pzjozzivSFiCVAGrvqyUssavcLq3gNjPRzkMDOORW5JpVTquz30UKHqkNqBFiglLqiSNSWhzZnL9Uixfr11hdCEIJigC0YwXJetL5walSz3k1aMS5SvZeUUN1n8RYlSvipjVzBpYCLb1kLb1wf7Ktp+BVhHbNjeaUG83Obc4TQfHtL/AQsm2vU9e7T/woW2oeiVhxgg6/Kyd3sK4e1vtQB4jeWTPvJrOJ+XUHaXdOhOFpXraO/ftcQR1f6tSfhKXHs/Q4ZWNVwqNxyqvfY8BhOJWz1QqJZanf18K35MVy5VUC/jNojTwpOrTjZhriyYvwsMLsoAn//scc7uiA9Er7XTVnirlBxBW7N11B8vWo73YLZ7YHGS7Oq3p5ob4PLr6tnY0VqeR5kg5j2gq+SsqvtY3xE4XMRQcmoifjUVXVrYu7le6yclDHzLWJzy16LTZvml2f+54DgSJ+buyAhHGBG/4pagPOJD9z0l4fq74f0AB4OYhZGDre3lDHeIkVJ/dPhiBCdPLPx0aiDw9TrGCYxsp5rSjx7VS3AI7hnrUUvo3QeolFI+ut1RvtzIz6nDmv4FsKYRb1Q/De251LwbdlUn7Mc1IkdiGYSSDeAYBWpRJ/W6J84Hdgpulc8Y+bOP6vY4cbFuJR++lTMblJMKPrfLfeyg9x6pGera7++5EEQVXZ+JNMJc91HTohefCfm4tCb/Dfm1gYVZ9puFDWNqfxXpiIS+gGrvRJeweY3crLtNWccO+3OOOQgO+LYjXqN7SK5A+daOgdS9yDzRLbW2ezhRfOuEjpCX3/ExPb+1TLIOzoTv2NHMY6VUvmewEstYI3LUbSzTY/gMq/lGHk1kqispp6ewF7XJfkjp3oUToPQbeaRMZbWTYpu8YoBhtSk7mbtpEFw9nfS+BT2Z0k2Cmod/KOj0o76z/Bf6X/dBQnRC0ampxZ8Qu9YAAAA"},{"id":"novels-23","title":"زمن الخيول البيضاء","author":"إبراهيم نصر الله","note":"رواية تستعيد حياة قرية فلسطينية وتحولاتها عبر عقود، حتى النكبة.","moods":["social","historical"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-24","title":"حرب الكلب الثانية","author":"إبراهيم نصر الله","note":"رواية تتخيل عالمًا مضطربًا تتداخل فيه السلطة والمراقبة والتحولات الاجتماعية.","moods":["social","fantasy"],"coverURL":"data:image/webp;base64,UklGRnQEAABXRUJQVlA4IGgEAABwGwCdASqAAIAAPwF0r1KrJqQnqJPM6WAgCWUA073ChHs65WneC8rrzaVc7avB3t3exZxHJup0InfVPPnZK7iGioLwZY6E1/NAzxsL0V5dEb1cCMqdCQSFpTJGvgO7N4y45fxJFvKjGPeb4fqANEYKgLRKYExuW/Aiy9Fo2x5WfhVFOCRVI4ta9ca5v+u/YWRcomFbI6CGc9mLYPJa+liZfFge0GWQSQfSp45cd0cBQ1GE7bDkTkKWhiwYYe+2G/FXx7vihO3uP9qF/q/NLaMaUXyxVt44gyfD4wyZkXtzpFFItQAA/vQwkqw4TuU6hP12R9X13TteLTdGSndEfXz8Q/p4T/RHxQ85xsmK+dhno5qxzBf4pXGPCRejg+ctri4kjcd3BSjOsFNY/jP3qBnrV13qUNBu3w4ggtEd530Z6YIw0AfdLmvcTBOuuwlHNgynPJLVkm/wiTPekvJSpsD4MIF0Hmn4ld+iaTYYmW5DtYaIvZj7XxzW3a0Z5iX+w6oyilqPdzo9M8KaQ/OqlMqRKkm2caQsp68BDafVP+fqxOeHqAi8x+j1CfZvU7CazNqEcTgzkxqKlyBs3kjUPEwn1PdXp8iRdXE8e1cUb9v41eKIBub+YA2tPePBdUKpDC99Te8JZIVOLWE/MJfUUvAiWvNUFHdbnSBMquackF7xV8LxqxrNz4kvosN/RPdgUXPAfjCa+CdasFzfekAIuOIW4wFdigYlFeDFtm8WXrp8cbW92jIuwn7ZJ/qU0LI6v1S+P2EwCLRmDq4pycgLGtj4eLpB7E3/5CAMwCNWIpwx2Ao6FNQEdil8tskOqS9vyY3mi0EAwkkI3cZbBFtl+wYTrUZNCY+sNBsfqk1Wi6hj3iNnRQL54Fr1FRhU7G0oWn+2tcYOwabGNcVo+V+9y+HjoHkFTaWpqWYxNI/p9u+Z3x8JP2Zh/Ld99FrrmmeXjL8rmYXOTXPvy4Xl+gr00rpGkgReR3bzASkGcbhxepLAqh53YEWrXh3V79OBQTmSn3VyHcXLCqaV1ZnU5pmPfxvLM3oDxoLzFWzU5MSRYgHPan20zvoteZCPLyzqDXWbcFcn7hIp3L5THr2wMS1Bp0FU7kxUkMlu+TZqj50MYg2TdMO7Y5JoTeKLRqQDHCfK6ljFfwfTAPp1OY4nL+1Yd+VugBnSlENIEMOcIrawbf9ytm9zNCDx5uBq6hpEF9h5hhuBPCy4ccPeGITHcGVrxe0yZpMZuBN+0914N23Z268Fdk+4pw0aTSN832hk26+uAFLZyM58YmDswVpw8HdWUjklMkaP+nBD4OkKurFqpukJYm91Og9emS44MHO3j0dFSkysI8S4flWTCdCtmsJ9vO2RxgFkFDBE4T46ZhzcCdm1jPCWOj0iceXQuRTUtjSDBxJhlLbCe/MwB+Eiaxd/9WMw+eIAghiCOp4OoXdOnJuRoW5jhxKxPTCz+oNUGxeIRhdFMgqhaqG6crSnnZr8bt4CdLjt2ms1UAA="},{"id":"novels-25","title":"التبر","author":"إبراهيم الكوني","note":"رواية عن علاقة رجل بمهريه، وما تفتحه من أسئلة الوفاء والحرية والامتلاك.","moods":["classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-26","title":"نزيف الحجر","author":"إبراهيم الكوني","note":"رواية صحراوية تستكشف الصراع بين الإنسان والطبيعة، وتستحضر البعد الروحي لعالم الصحراء.","moods":["classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-27","title":"كتاب الأمير","author":"واسيني الأعرج","note":"رواية تستعيد جوانب من تجربة الأمير عبد القادر الجزائري، وعلاقته بالتاريخ والاختيار الإنساني.","moods":["historical"],"coverURL":"data:image/webp;base64,UklGRoQFAABXRUJQVlA4IHgFAABQHACdASqAAIAAPwF2r1GrJ6SipxW9mWAgCWMA0v//8wATbsheNFrbU61Z637TBKZWzHZ8JtD7ZZ7YEusYBbR7C0ZpwCl+F8VPDBUtg8P1lOwb4C3jckML69BbIIOSQuoJG57YVEsHSJfsj0QJ15b7nfhuCm3bEDbu5muzfFAlyuqEL3WQw49l9kTWKV6f8O2NJX0Zua6ll9UFIsbvBvQC97uQLJ5zymha4UjTI6R73qT/zvPr+8ny4TdifDyn8fH+yyAW6voZqdgk/Z3KNTejR6G4X/+mK17frrTbKruEda6VTkVF55VkDkIAAP70MErfOkD/nVbEZP3eJCCz7eYgPgZY7B43YTkiYSn/RRVnNBK6tZHVP4tvBXpBtO9O7h1WNVWAfwcjWHiKGnKHI+L9YK1q/V9r0cKaZv4avKaY6OzRWseryFvkHINm7BGtUH/HAvUTVAVqPLdYM0tLUNuGyWHsJyT/2RrjZOTyNPixpaLsAUuBEdzUDNZnEo3THILv8eZJwhlyJZKs5NktXoXDBIPCZo0hVq8vDWzpamEL8SW1m3EfJM8KKdoNhnYMVGpSFBd6jumS6Hc5jN9mwdaXsYmS/3BFfzQX2r561wkQfoGJrlG4qK6/thkLljABjpyIHQT9FzOY3cPa6TJADkv9VWpnesb8E0/u5vVu1e09a9sQ9qxZjsipS1CNhy6NqrRanAEKUiAm1JPDSMHCCszvo7QLBdRUZ71gJ4Lfjh7B4o0lsEDXGlI4q4TXZ/JBc0WM/37MLfBJrnizuyH/8zetL8MsIXJDlWHTN6hZqyKbzzFswS4OHbmLvHu5YmkZcOLxpLerLVRHoK2R0wEJM6ok3QWGdVWYIkU8YdQMxQ1iGV0fi0YhX/YcXqOXgiNr/e3EbS/F5iviLt+oKKmqHgMhxn27da9uWJf5D/whI1hAgyvmP6awet0s4aOCRUMOUYKNLQX8RLaznDOxBlL6gkkUlt3ai0RNqonKWaDNttBb01U2pr/t0xcwBGSY+9bqENeROZw+4ZoRQyTYPSyeeXzeCam76Tw6xdvb7ynKIgdbpSO+pMJF52qc32gaLMkNQYRyTELi89B/0q2U3BFMMgSDzcqGoZ1LTuJ+rBsQozWOcmJmfwWMyZhK25c6oMcx3O65Zm0Kd4ed3miw75GYCSvGVOUnZB9/8BcSw782sgrCg95da7aYLcxIdUjpOS70YcYBNwvBUTDVCXctIsuL11DpbTv4C/uRad6JFp437cO63kUF9E+WLf2EOxI7gmiiG20iaVMR7xnU9S7l00iuH7knHg08IWniR0ZH8uU0tRnNm6+iSysvUJlBHOd4fTbIk+G9Da5wTAKXmFo+AklK9bfUam/Z7wQ44bjJMxNhKRyLDRS3Qr+us5/M7x0evzlFcqt0noLY3cpmsh+jjgCYx6gE+zjdp3lti/ME4AJ24gbGGlqCi20E8HoyUNt52toQvX9nkXP9RjDGJ6zHTTISbFUMYuBrR56qU56qyLIyCUHNSWb8c+H+6FU9aEoJ0aWlGraMUhsVtqGZKRSGNGqkjBxPep1vzFFveu7bXnHukqxbAR2kEU451WNE5Hv7hGZOLg+HfG8WwkniuJdJgeq1fxvFDMQuo3CikMqNtxFBiJJatwfzSM4952Df2kSFUz7FZh8VNZl7cJXwu2TOoKnn4cgzqGdHXFNFtbw67ctG7fOIt3Lgpy28W7XEcPx3ZVzC7IcwhKVa5b8aeTBvMfSCEbsPUvHo7dyRiO/Yekyxx1VRZuDkod1FlLrk7kbtqmKsGdjFgNy5Xt2cHoI+P35b/JD0V8ed8oDEOWQQdGzaWzFhRqux+AWKCP+r3xzdkFDW6zL1wWsxAAAAAA=="},{"id":"novels-28","title":"أصابع لوليتا","author":"واسيني الأعرج","note":"رواية تتقاطع فيها الذاكرة والمنفى والعلاقات الإنسانية، وتستكشف أثر الماضي في الحاضر.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-29","title":"سنونوات كابول","author":"ياسمينة خضرا","note":"رواية عن مصائر أشخاص يعيشون تحت حكم طالبان، وما يفرضه القمع على الحب والحرية.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-30","title":"فضل الليل على النهار","author":"ياسمينة خضرا","note":"رواية تستعيد الجزائر في زمن الاستعمار، من خلال حكاية يونس وعلاقاته وذاكرته.","moods":["social","historical"],"coverURL":"data:image/webp;base64,UklGRvoEAABXRUJQVlA4IO4EAADwIgCdASqAAKsAPwFyr08rJ6SjK1Y9UWAgCUOHiOBMZa+sWVzj2Q0C3L3GdMw0ybzfDnZR7CPh5flTq9Z7hFlDJ1b5aQNBHSzVj6blIn2lPXpngC5MbZtnflzul0AfN7zCxYEJ0ZmkRwD6pVEQZTKPfbla9zON8/zVD2ZAERomcdLDi6rRLEsVuE8IsCmFkfbwE8VHD3l7oIOUgRxTK8q8RGU4VTXGznTtEc4MGYRTKvkXgndA1d8627Hm9OnBpK38tD06z3thkuChV460L25np/eQ+Z2ZP7Ipayxyhb7dA65tuwftDTtjkzQyY34+ftniGLhaaMHKHHPDoCPvak8VOnhdfyy54OzwIltqJ4LUNXVF7D/uKY3fs35CYEZFnigA/vfpmlV/OuQQ8OuEsokM2WNPyiuVW+waaduy6NQoo/E2eA4Xv6yrhF0TY4aMxuDq4im7qo190mYPdCKHGsIuBtMcK00e1XvjHfeGX2fmqkmfzHfe26/amLCUnSgkEIEs30VTvBWShfB8oSD0A4w/EM6cAJaRDmXo8/cnVE/JikBVdrv3tapaGey4WtBvUuknT6RtmLfRNVG1d2ZwoLxFJeByLWUBzCkuaOjJ2Q+8PjVfx/LB0HGbZ0nrTVz562MNpiRj3bMEGJfKKoH4mux2ci+Me9LUzcF/SvhuY28sVoyFhzox7SQwG+LcXMlL0Mktto18CQzP/QBNEIO0/1TIIVs+b45VcKxgpulMVOOXf6XrbE5D3HtFKXpgn9jJGzw6r49xTM8VPAnpZr5FEjNh2EyXPtMT5W0ahxywJlVcTB9EB+kLM3TouDM0MntnRYxJkMxnYPKHlZjwdqtIBFFe2tPs04+9Qqz2vKidIePluFM+v4gzejo8aznqwqWP/mLfuhRDe7WY4Kq/LrF5TK/Jmd56k1ly3UbMtToYQRKwDtb1c4/7ofXEkfEzZn669lZ+eGk7/WI7Emaf2BOECEtbBB5F2X7XPPGECmikFoE5GKJJFyztXDfV8cUbYuDUtYrPrnZi0KURnjkiH2RrQEq5OPq9kgsv9PloqBqZus9A2Z6BVou3FTexRhT3jcXIJjfhWN8jCqcM0hpMqMZcbg4xG69gvP9pYw4CZanqGjYQ7vpNUQAAghc5kJJA/RgNUe/S4LADHaMwucyuMc5IfYKHgtMhSw8Hc94j04OCcivJnuRQyZz0iqxwqMK6YYZbtPJSjUigw1filKQ8yWa76GZ4vgCr+naUYKi9Nb4NQuTdwVFvuvEwGMT62QHS/I2BV/xY90cA/sRf5zpp/7OvEvlnUAX83tJFMj2KiiLYijMP4SVXmZmB4m5OSgsh+gjTb4xLuycURRI7hQ62eK+gNh9qnPnzai0Cf6IO7jwn7EvDSHxWlXa+8H8lIXHx9NletIIJCT0g/x/rVgKUW8Uxg/Q7s2+8PIue2GCx9+bS7z74gAzvoNKGCx77G0yn98lWgXXCoWUIYYNMUtDgOTlkx6+Qocoof4+D1J9rOLFoIBIWlwU+S7v2adnRJU3K+6gmKA888BUVb8Cg7kOctDIzVjamzfb9Poy4HOFyRVbga6kWpb3/zd1VsJlZ2jFk/k/1bRpocOL38FLX5Q8evH+8ZJ9EtrLHmRstRalcw9+oL/7K4ijOAjkrZG8BQLhA3UEMjsuf4J2+J9cDm+XOaAAAAA=="},{"id":"novels-31","title":"ليون الإفريقي","author":"أمين معلوف","note":"رواية تستلهم رحلة الحسن الوزان بين غرناطة وفاس والقاهرة وروما في زمن التحولات الكبرى.","moods":["classic","historical"],"coverURL":"data:image/webp;base64,UklGRhwEAABXRUJQVlA4IBAEAABwGQCdASqAAIAAPwF0sFGrJySiqJPNQWAgCWMA0d3bN+VoJjgO7CBh1iqiBeiE8pLkbb1TXnDlk/ZgC5tDOpYmM0pGsMeiXYe5PkatspES3RYCl2RksRjw/vSb48cZSmaQF7GjD1cl3H5KvqW3HJo5Az1AUu33nN+PyIxsZrPvX5/3ZeFzxP7RvH1/anZnxhBX35JwgtjulqNKzi/Kke3AQmgN29Iukm72L8U/5MW/pXBKr2I0X4mPFaWe4/j87LQ7rxkcyIf8MFxg3350JDtX1ej8gAD+8/aTf8QYy9WdznNx51SLRN/1hdBjXcn5h8NWVybxnhMGDo9eKSftl8jWLzCflnmcxmi/Np3m0sJ9+dZEs2TbuKa43hZIHIDUNcSvyZp1kSv1VE02scF6YeTTsAVUEXbYA/foS0CV9IqsVfX0O3D9RK65THl2FWc91B3DVTvM+hyWrudLSXzd9HIwkbMcn2avLX0cuFk4t1F4/8aoJujwAnrhvKPSfC0VQ+GhVD8QG7vMdJG5T+rFY0q4cOIkhmjF67AOKh5sRcQ8MoLj+aWlYYsoFRk1tU0jtKgfdPg6Ps7vTiH54EvKkloX6ucZnA0Tkq+LbKuxt/d/+t4OF+d48m551fE7+4KfLyAnBYWnaGaNWkcN+3tFwCjJroWvscBLhoNdbEYz+Kkfs7PogHbiRP4V1Jayt8AmdIHWofnvyjar0ZYo4vr6LX3y+zAKJKTXvwtdCVGgHmUnUUkkdQfaoCueevR9bU5hmNQn0fmwQi5Ox10wXYASdX54AzGl/U6Q4Ja1l+y7L/sqJP57Ma+wxJpze2VCnbinUmYPQKtuH37HmFIwN6yIopi9VMEK0CmnGCCX13mnvj8nWQc21wqF0yvsrXWSKVH+d07SI0WmkhQ3DqVE/bHMOuu1wvhbEo6JIYaiF4WX5Gt6OAjGmymTQrPVuF0oRiKsGyu1ADFHkdS7OJOXAXXpnLTKrkEo9tyLosZ0xiSHUojB7b6cNuVw02IxKn1RcqpcLXlWRKvLRTUgy2JF3LITy9tLtjKDjhlrC3LGN23P/ncrtzRBvIIMlBNyLlS20nQhBS1N/AVz7UtzlDDY72HTYO/6iBLypTcU0Vg6RWBfO7l33YHPDxgcGvLosAddbUmqAn0S5hA4UqLnfORaqvFwunHpqmpJvk7NiCwkz2Yyd+JD06mxslZf6b64yPgGmcdhm0bE7KogXFZzDTc6aRLZKgNjJHAPcCBUSY2b4ms93lKXO/sfwrbtGUVRvjIi1q6IRfBjQ3F9PSDMs7yeGLP/RxhX/qecCucsx0hXxYbE/kgTmZxkCIk9b5yjbSRp7aQfi32r/3depCiAMWauSxbVxItUxFRyN9QvrYr5Gf/dvsAAAA=="},{"id":"novels-32","title":"سمرقند","author":"أمين معلوف","note":"رواية تتبع مخطوط رباعيات عمر الخيام، وتربط التاريخ بحكايات الحب والسياسة.","moods":["classic","historical"],"coverURL":"data:image/webp;base64,UklGRqwDAABXRUJQVlA4IKADAABQGACdASp4ALQAPwF8t1YrJ6UjoRVaqWAgCWVu4XHg6bFjz/9buNCejt8iSNrhl/7xkdTKdBYOMWfdfp0mXg/LMPFPBJXJ6c/PvpcnKB5H53IjiAmHz4J1db3FV1YXKL1V+3MuKNh9F4BjoG4q1RJDJxtsLTmm/VimCTwc/chQq2NAYrnJSlAKrtWJjF6epCPKB9rocN4DIu2+/YL3VR+ZfvgFyf7SijLGKA0zUqIglf5vSM4jPdXQ8Ohp+ytJNx3//i9XvB+WeeagAAD+/ZCt60XM4EnXEBIEOqC99/0lDWjFW0Y1Ha9g+PnO1TfdDCTwlSejLsAb965iLKKppYCHQbRw12LxbyfDMCq8Ahm/sbAiadbxVMfmUBpzmgG/624n2Txa3CA/nVirHctPC+oTvDSJxe7YnV+avN8Xd6raHpfE/l9Uhozac2ylLnjWZbsP/UctMMh/jb6n+t5kxwr2nX/oVqr5G6TtBwOIAsUeYfg5FSb5n3ewBvugO/e1KYQCTN7VY76zm+1eCTTpCE9EpQsz5x1Nm5qo8h41lrgpeRtsrCn/RIaDr05k3UGftmpRgGXn0O33vwBFPblfvrVSL+mKvNhOvG/TzOZV55DO1/YrZ1K4q9gfX8CMrlSnKDz7IrElr1wP6s6P7ClwLdKvu/tc2OwItL7ULMwlXTr/TDGIHQxLAvxNlmdGoejXxKDNvh4qMl5ueU8KUh5dsi2L+kXoeeIyUqiG3ysrxIqTGyDtDBWC5TYH8wKrvVjhzSesB4+d8Y4FIiFy7pwNZoS4NYmMKbVUjDMZn4NN4I29Yn5BNfevsL6Rs/JgU8ORIIqShbBFcM7/M9JLRJNm6Qx/KmI0S77k9xfnV9k66S0q4oUlJ5Zkc1p8FUZ9RbQV5aYbbI5FON3psjz3c0r6h3+re/suqgG9Ng3dAE65VsZ9N+ruyRtq758P3wsOcu9X7kBkxzZLwdPGSIJxpyJBr2knV+7oayVOn80F9yKN/otLDMTDbCT/GD5Z/+GVdV/sUzc5PbBDLsR9B3k9goxgP7HTXHSGZYBcEwqr6YSFp1Zi7X8NDf6XmYCl5b2WTThEn1R0Z7DWpmIDi+LUxRffajQ5bCY3j3PWUPnd4Q7x+0+qLSjFPqyrOvysINBG/2kLJkJPgAq8OXJ7X4r8+GNnHPbPcO29kMXxANFzylKnItNXq7TQmrubNi5fbruc9KnDxXyyiU6ZPX1QtIjTtXQAAAAA"},{"id":"novels-33","title":"حكاية زهرة","author":"حنان الشيخ","note":"رواية عن امرأة لبنانية تتقاطع تجربتها الشخصية والعائلية مع عنف الحرب.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRt4DAABXRUJQVlA4INIDAABwGQCdASqAAIAAPwF8tFMrKCUiqRcZOWAgCWcA1WHWGJn7ozVuZTiVnrh3sCBFJ3WTYTXyfqLOUoNq+7lf2hLlyZ9VgBYLfGYFqjMEKRUEQWk6wikHTshYJ0l8v3apQzqw1QJSlLNkUYTXEgxbu9gdorQ+tCMdOC7OPb5H6zmqQETzNF86j/0c9OnwfPmmUhuvq6OXbo/guueLsFc1fz9tjLx2y0CWSNv97najUIvgptpHdg96PL+QOhlcPEC9bLJUrTQQgD9/O1zKHFhW04G1L+ItwAD+94wCAMKKMaQpzz7l01dRgCkdHJ48Ewk5xJcJ1C8aHfXCBmbLAc+DWyVsqdiiomXkYvRMnhFfjLw5Ri+myo1FwWz9x8C3xWGPCwcF+VrQ+qryAzij1evO+wNZo822ZyJW4gkNo8DFylSW3p7N0QEBnHInjL1pSyfzZ6cvdrLhLb69zRRpms4iv22TKbo4DgtwZxkjyfNhD/g+1YA3tIQUC4M8Y7NDN4Ns0DbuUSFzFNkrcNFFOhiQw2MrcEepqsjCVdJ5BaY/PvXwnX2czEvnjYviKNgaHrFY7efXvp7Gl0xX4RV1rjZDIZ0jH5aSKx1Dy0esYjm37Sr5jDd4vQDcYxhkmhjrOier0ykII1du96Fzs2qfLayvqysxb51ru4IG2eBt33ClHGO+r3PvL634EhIHJMEE1J7iVfR+s+CVptD5oQpPneqRhalWjSQVPAOYdr0F3Z/bLLhovDhfkivoEhmpxHoCRLY48OCNxl0Z4zOqIaZ0mUQInLfAH+Nw4HtfSnDYMxM5bkeeqscoygrA3NtgQY2OIoFmzmrufCyaxRFr5B6ddjq/M62XZ0i1pvjsQO9ylohxVnZfb7vc4ycqVrbmUewBVjiH7AZQw8uMtretL8RHR6RE4pjyWXpS0eVGHxjOxAe9O5U+RQ4Epgvd+BMEZydk9/NkQhpmaKd3DoFFgvdBYaVZTZmzviwCTXlsQJDwTbF4PtD2KDFd8KY6oo0VMVQGp5aRe2IcJ7tnUUFysDPJtjX8TsqmvTGlqaB9Kmws4NQXtUQtABFQQ2Z3V0lQfhQYv8uWY30y5NUOxLv0JfptUepXwpMkK3FjFyYLmDzRIlZ1Muw9vFCcuxvHtlOulaIShClAOlFaEbqcMm2Ve9YksMLiDKMjy9yPss4NJVxWhSvqyTbaZckJQee+w/sgkzJqfkpFO9DgA46E5rWkT8avyAYNX/Jb6+ccpcEVC2a9IxuHwQWN5/0HxVVI5MgD/kWScHeFiVQiGAK6JJdkzC9RW4EkZUwAAAA="},{"id":"novels-34","title":"بريد بيروت","author":"حنان الشيخ","note":"رواية تستكشف الحب والهجرة والتحولات التي تتركها الحرب في العلاقات والحياة اليومية.","moods":["social"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-35","title":"الصبار","author":"سحر خليفة","note":"رواية عن العمال والحياة تحت الاحتلال، والاختلاف في طرق مواجهة الواقع.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRmQEAABXRUJQVlA4IFgEAAAwGwCdASqAAIAAPwF4sFKrJ6SiqBgLqWAgCUAZtyEpHde9kI21O0LV92ZIHFMaYyeXZt5vuHLYX52SHiTQC6XhVbtHW9+65sr/zPaVl2QtPVFRIPxKPpmKYZYhylJuDjf+kXboLJg27N77c+NhbtzfD+pRo5QYdvzrP9dJZdPBW+vpev6NJS3SmtbmI+zaUyw3s21kNc7NXh7dPIAa4nBuHW+s3V6hms6qptiWoy/1szUu/nVDbMAYgCIg1udY0vEOCS9CKQgr+YyOlKWznZr5jv87bi2YKlSCddOdfFwEroAwAP7uvWSw+rJWfETMOtTrPkKLP6N4gTlBMilLF2FoUFdazku6VDQdTLmz8cAAPLGL2It0qIjmr3CG5ZgEiqoEOBhY5dxemN566yAVdXJAoCf7XmpvwsYVgePRrvFASxyM6R52nCW00jSgG9SgkG8RYsksWknIQbOjMoCtZSSfSAUayyNHaB7PuhOYMHbtVu/WYAdsZncfhFFjanm0dxpmXWsKFwAB+BlorO+aQoVkOJBUWabriEUlsNvjq8IGUElxLveZQ4yATQTgbMeSGbKf0HPHfO/WI1ry57MI6YxVCcVW0frQushVWbuAz4vGeW2oFslXsjlLZ0QlKXbddrtU+JHrW7DK/VFyPiIhZnG8tqtDb7olgCoWE+Cmfno1nxdKfysN/hi7Krij79BYlzKq7iQ7Tl/D/9qm9QehhkIYHTk6VH5qDlr0NYZe+fz2iyoZ6AHBd1/dhehSxAFJAC9Y+GE4rzx5PUYl0IR4c0NurkYYmzXEHQEZJKx88qv+fo+jSSuLfNgY8BNHd0MThf0fZUWRbMB6XBj5IfT81khCKvmY9UzTRoLZlzED+x4woKL2PUhv88TuaXTQTOoAsjBOtGAWXIWmMOQxOXC/h+2sud1pHIyq624rNehdEsSLJ5spJYuOxtmzRnR0SDbhuXxxLmXOxHa5cUHOPIpIarUzuqijENAi0ZJv5RQW4yCay+KIqYED69uggWZd51Jae1HXsd8J930I17QJFrNQl46jf+1LezNbqGXcw6BKSpqFLZdc3/H8MlT4WxkgHs65yccLDElBjVf3mmbRb+ZTuPvsTfc87vUdkF6+dMNJI9ztwMltakXHH5MjDVuVPw0e9DRNSqVtvq9leJBWVdCW5KSrQ4UMP8VnVdtFWaJFKkMJVRunY1IG37BUv6et6iRwXBwf3lKwKWCmrrhWXDw0mIg2GnO955p0+9ozD/MtDRijzHgzv9RfmULohX6LGmIl6MnPTDqTKBx8hSGf8w3A7AN72D99LAwkwILrzs/RN2ITKU2ZWYmDZeHL5KleajSL0Ya5+5bqcdqdxWA3xcWpB0cqV80WtxpBxvVL7/QttBODqTurICSHZQ9xWED+b552xxA2TSEktOkQrHYDHd0BkENd4l1l5GXvqMkspUWWU7kgx/DSzcan+A5la/pixdyW4Rkd5HjyPHQAAA=="},{"id":"novels-36","title":"عباد الشمس","author":"سحر خليفة","note":"رواية تتناول المجتمع الفلسطيني وأسئلة الوعي والعمل والحرية، مع حضور بارز لتجارب النساء.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-37","title":"الوقائع الغريبة في اختفاء سعيد أبي النحس المتشائل","author":"إميل حبيبي","note":"رواية ساخرة عن شخصية تمزج التفاؤل والتشاؤم، وتكشف تناقضات البقاء والتكيف.","moods":["social","classic"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-38","title":"سرايا بنت الغول","author":"إميل حبيبي","note":"عمل سردي يستدعي الذاكرة والمكان والحكاية الشعبية في تأمل تجربة الفقد والبقاء.","moods":["social"],"coverURL":"data:image/webp;base64,UklGRvICAABXRUJQVlA4IOYCAABQFACdASqAAIAAPwFyslOrJi+kJZLs+fAgCWUA0UacBjtsZxUMJoEw2wIqSS/WPmhrsLBvkxPYh15BO0RWl8J7mJrlk9rdkWpXhrUSrhyrZ6kfqhqVQdTolJLqSLj6wfer/jhdlV/G6lTqj84OX1OmK8A/fd5+7pkP9E+JbSNrPvTQLqkLyIKyA5j6kwBtA+GiR0R27M6ASwhcaSjslYADCExusWBINhQj4AAA/vMGGVcw8sa7123mocqJuX/seCLJwqj87TrUKJuT2RncpKVPw3cc2YSmyaeS+8kabTuVLj3lvcWz1Fy+MBT17ZpsspYfaELcmS2as3KcF0c917Jt3TJ+nkjMzaTFczjYaBSmt1nzDSyYQ70woBqSPVuAGvMLuelpafYnf0Zn2JGzufHghob6LK4ppg/0Ajx8q7Bbj+MLw/oR1RXCEOLz/bIG5sqSOCTN7EG3YaOWwy6xtT50xJQWofhhMMQUg7somL76rvyHwFbF/XpzKV/g+9X/Lf00KsADAvr3AZue95iITUZSTEi5fYJhHQt7G6mM3aO0fEhq7XUb3zbzZYWhVxh/HPw+jt2GbVAtM9tpf3HhVQhf1OiG51aHzzfnvKv8nUPgvHo+HKsNN/0ow8jPQxIa/q/jWNKZd6GMXDyesnff/FuCOrsfe6VW3H/6bxnHrLQWSF3zZ81JFMlPHvAGaw0JBNiIc22oztody8GlBOsn1ndzQlAH7rTm7ZTUKRxEpCi095boRQpF5FIkbj9gXila7ZGo5vzz9QrH33yiS5YML5qRoKsGzo/MZvEvJm2rLkfRW78TPh2eVcjOCPAJ6FFVzmHM7pYG1amiK0nL+vFsY5+htPdick9Zup9pGeGJEoT0HVE25PA3UJgsKCBAwy++CRtqO3UKdrq+1Iuvexx8bRW03uaIlLEwKUQt7nNiHI7wQL00hpFDScbVU0KcAzOfvOVRbCKTWyU1sdkprrdlEeGKb2UPAAAA"},{"id":"novels-39","title":"سارة","author":"عباس محمود العقاد","note":"رواية تستكشف تجربة عاطفية وأسئلة الغيرة والشك والعلاقة بين الرجل والمرأة.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRq4EAABXRUJQVlA4IKIEAAAQGwCdASqAAIAAPwF2r1OrJyOoJ5iLQWAgCWczllwDIO5Gz+kK50R7a5kPDnTSNIFne0y8ZtFcxwssZijHosXzYJEt/3x4Qyd47VcWKthNq45iNoxApGNJVW7PBpwDtlQs5bVW2roz+3wOFWy/BUtvsXRWyGJyenohqjLsLm2Pj3vywGx+CdU0I72vQt7q0shtGGrpmAY3IUJycDbNnuBJMhqIkEaIy+qZxvFrGlX0awHId9z8LUIQRJuqclGucx+N9UM7U88Ac6MXYZfbXYSdEgzqVq7wX8FL3lsfiIh9wAAA/vQIznRcx0VlwiIyUzjvYAAb8AFFcI3YNdFSazNFH951SaronTZjs6tPrFFgH/vhpj2I3n8AAPfcSKIvIH/AqQGuS35qD9rGb8L6/lHn76NBQbz/a1mmEr1rNp5Kb1D8kZ7m10rBvXn+9VODzVFh6gBOp2w22+PINGwneshngsiGHB4CLlOhvDQPBTBF9/8iAaF2gv7D8e/1uupfxMyH1k5FZQnghS9Wdh1/F72oHoeIdK2TDvaqAsTB9WrQUuQY/sbFJRZ3nrjfQKuickqk+Qs1tFIF5nXkzuKUesWU6zNZgNg4NfbZA+Dz4f+tCh05bV6kr6maHKr8GjQm3IQtlCYHwOR+BMBtfg8uLrn/HJneHSfrLKj8uZlFCMXztqmx1OESq0q1WFoVzhoEPSURsBOgvHWZDpDkDtnI/WLjrKQxaTM0plhxg5Nr5jZcVcstqe3EEj504DQMwvQRNIu5XhsXcocg8ARpXxSIVgyuHkz3BKLk6nVNoYrKwc/xoxgEW/jWe4oGTMdmFSvfYJ+fYsCty0OFNeFG8IKtwFYtlEcnwzRliGsAD9/0t+YLnOdK2H0V8veQ3fkcnh/fMqDBtTAIOdBZ1X4nsU5ksyex4zuqYzbpZZ/g6fuKtQTUzxGDQZCvWhYWImDlJwVVObSltDAdKNQmJ862hOJzP+Uu9RuPIk7wGfhieUiGOYFWmCY+ppWn20ozDLT0PGkyNG2WTd2p63rtqfuClL2Nf+IjolGkmG+GHcbjaI5BFz+q+LixsG8IU0L2ZLLDuHevwu6TZ9x2yXCs3c2kI22Y32ua2EsjwzQcEkrBb/rV7B0CLKhPeRwyyvhqy8RijzshfFxNxQ11ab0D3aB1n+gIsvifUh1CLEEQ8/b8ATyao3SEpA2b1EmVasnmg6cpPizbnBG8A2s35HZX7o9HA7A4VybmmIKEuA+tCSjbNK6vCFmqgFfuzjlBjhAjfVzPNh679P3De7V/WwnlMk+Qm4IYp1xKGesxc9sZji++OGSUnbp5m1ixwR2QO8VuQOj3A56moHvvwgTVpCGfh0DscaGJ3vh4UAN0J2Fn2XWQWywsFxvxHKQExvm1MMxzK8bncYb8/z7qPgaR2AkL0ZAf6L1dAMR1B/AVaSM/e8iI7Qp/hlc69JpwhESEQvj6d9E/tccDMmlMxTOMQ9n9CJdbMEtc/3Y2fuKqqs2XG+E69zT4U+XusxPrtyRlunqDn9cBvEYMm2Vlk3JiGGiAwlUMPWUalgL15LQSA9/y6LkF24XJp3uTAAAA"},{"id":"novels-40","title":"إبراهيم الكاتب","author":"إبراهيم المازني","note":"رواية تتناول التجربة العاطفية والتحليل النفسي من خلال شخصية كاتب.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRsIFAABXRUJQVlA4ILYFAADQIACdASqAAIAAPwFssFGrJaSiq5N82WAgCWMNwOWN+XDapUGK4qC8WXXC0srcfocvKUnYy87Z2RUN1Bx4jGr5FJW97HV7W85Q758YZcYx94XVAsp339JLUE3Co+tHNyLePrNy7FvrLXKBouOIAVGs7RkrSiYjsWuwetox5diyRp0RfVxI1FcqYcf2SC8xrASv3LPwsd2ezsnkWTdbAzFLLArBYUFpgR7MzdwimVxaoHbrNkHbqPKEMOw5O/wROFPgDsFDX0W5XzGOjTNLrTwBPQLEZSmoO/EYwvzH50duCS2G0c+De8v5tnss5RBrNTJ4SO05z462n8uLblsmNW8J2dNNcR9daaJeg9/W1LDoAP7z9qpcKx80ahG/zMFrZ4868sTjnvjP7DJD3YuW5A6hDv7TEbc18p7q21hGYEDoAfPKbU5kYemYUeDXos3UyXtGzs22WB7d+BxhPI3+N6/5db+Xlfp+N1OnE+jcyr3YVnYm6vm3ihSS3FfzMPXnzvuH7xXFpwNu7TUkvBZgnXDfimyvinrmrYzVk1lEgAnx7UFM9g113LNTwLmHKjlqgK4B8MwofqFRJYD7sfhR64s6F+0ZKolbdaqYpoT/EJSlPMQMi6nIML84dwUgzsAycXWeEkYmMs1MKPnT8LDoSY3pWBBtdZ4aUiA2rol63/Dz9Xovl8I4TgHfGsH1AGDOOosoxrnREL6KLdHOtg6lmA8oYTeJJWVGKCjHiO2tx0zAiwj5r7jK6nYDuyGgYzp6D7yFGksM0TojeQpT6pJAjHeHXllYshSv1M+BXBQYo4mSE5n25z5GhJZPDzey1cSjYU2H3zcFGmxsiNr58Q019+z6FWCMdEzfbGzce9wkzujMsHTXnfl0gmvgCbLWKwKTW+DGomWVF1aDXBbu45TffZOyKzz/Tv6ndWfIiO75m623O/YF1+zE+8k7wQjptWNXVmFIbwQ/buSgxJM7GRFyG0NkveeS0rBs034uuc9enkzVDlrdClTrdXQ0dEqPLqvj/Vxxm3LH3/Uqtg/uUUKRD6hOMGSrpOSvTCazGYBwc8V8mDXfPSgadCaD/QC2/gwrDt8k146C/AG7PxQMDY0Cx1A6DGosTQxA4q6VAiJyYIq7uU+WWgnRWTUmGFMH7zh5itONqruy3anOltAmlyUlWfixlUKT4FvWLCDP6K+fovZSwGGYrVe2lGRfB/c7g1Hck+rak5ONR97JaUw+vykGCEaEc0/QXGtwfhUicqnp72fG+vGK0PztrmBr+XfvhG766Ws8IxnwPkc2tfh6QaGPigHMe0hXjU3WYVG8Hm0aTUqJpoJoQPSwMZQC36CrXtlrzJvEkoffFXAsbAALOzWbFnbOfLoz3nCYTEEjKGWOIE01/mh8xHfU0ofaM6UgYYPlO220bE5RYeOKI8RuTdH4hItrLAFxjn2VbzfxMQeiEI1biji2ipDZ7DpfdtTuEp6XhLLNB6JgpRbVNBBv/FPbM2jHhw8M4tZqs8r+kV88O0ZUVLi3xXCX79Pvf0en/DeYZjS1eNdY4RlGJYmKldTc++YEQaMvD7vxl5js1D2iN4ZI78/AydnWb78QvKlRHbcTWfNW7RW6yZe61UUmtM3Z3gJWJ8aTB1ZIE18tB8oF7BNtuRDbeqZSe+Kzn6IITZD01GeynWfP+20PSTArKMOtImAcGIoOfSmtF5KBCpNZHWJf+atFWkTta8lpeEFsMrexRg1do8I8MovL/lvt88b7bwE4MWhHV5hVNKgHs/2YDo2k1N7jPsbET0asOH5kWu6ls6dGEZytadj3rOINeYMJVXxC9DONfToHli1zHryLIC7zkiFa+0j2hlhY0TqSguP7bjCZhhHZNI5h+Uv/itqEn8bhU8Uj9ou3hgxuy78Pc5S5ZLx+z67ubIUo8mlZtlD9O9oAKJlQbz07CzOurlhmL2bQCgmHAAAA"},{"id":"novels-41","title":"قنديل أم هاشم","author":"يحيى حقي","note":"حكاية شاب يعود من دراسة الطب في أوروبا، ويواجه التوتر بين العلم والموروث الاجتماعي.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRo4CAABXRUJQVlA4IIICAADwEQCdASqAAIAAPwF2tFQrJySjKBUJgWAgCWcA1ugOhePXsMSFAkUn9xGMybJHpqQNX2phGEFJAp+ucdUzyrSkzkumpOFNB4i0FG9eTFV7MgiaEmqAmozkAYZ6gFaPYAUXtZ2I036eKJQmigo/UeTgouJjoUHEIlyUTjVJBi1mxeZElwv1YRLVNvxRwxKTw6yn0+NyTBKZgAD+8sIALGGNzWEYPgUqfVpyiOjuW7/fSJRBghiXRttrE5OeQgUPJJSnKB/yc/mvEtDFJf2xH4U+BgzEilFyt1u34ibKGm8gnFyZZAwUVRI6P7/FUOZBPapUd950AzmXtvGDv20uaQftHX4hrlchj4UL9w51x7YfoBJCwU7bMyEXpLRMkDKilB1lmrc9KZit/LEqau2VxjKdY6TZy3YEqLo3x94BwYzhz2iZH7wm2Zf8zTwly/vRMWmZnSGpbSpL12yIvPMMI6vlP159Z0PkDMxH64+zvxiJvqIi9lPGJLwtGDiTzPL9Oo7yjBWyRLghAnczkSqgVWTtEPKum3uMUCocitLEUef75/MWablcBBzF/Qs41xnIx4lFUZg42o6t+EYpiPLkeFqHU+9TH2YlsLz4LdwZz6nyhq7g/Gn7h0WMmnqwr9C+sp/8dcKT9SNfkiay2bm2CIc8wMLjdvc44SkyqPvKeu9KSX0jsq5TFGSIXsa48Rk59p/jScVEaPVwL52GkZsjUXc6HtHC1CWr68Ho4pBlsxCwqRHR83cXitlYaQmE8cqmeWwpknwiAsVTebBhYH98Ljgc/BDCPysBOqaeGyuDJxhM2lFuJUsiewD3ytSLlFzUD4SpVdcS4bZwrrG884rqjBAAAAA="},{"id":"novels-42","title":"رد قلبي","author":"يوسف السباعي","note":"رواية حب تتقاطع فيها الفوارق الطبقية والتحولات السياسية والاجتماعية في مصر.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRvAEAABXRUJQVlA4IOQEAACQHgCdASqAAIAAPwFyrFErJqQirRiaiWAgCUAakJtLaoH93vSyloX5805vTDrVw3KRRILMjRew6i9h1GmjAkvwiUxD22GnXF/IciJHswydRJQ17nQ+NEl8EypVfqfR7jzQT111B/RiNSHzY4bBpXVsOF0f7GgDkGRpfhAUkj5ahx9QEy1T5t7mOGN4QIs6Y7Sn3JzT3jasZA5md+E0LcXRzJzNuouwcNvhxIXrqIgIdNTxhHtG0P9p53MJ5YEbo/G6rEi0eza6z9mB9dbzxpRVaoFRM1GemoT+khjdBs57rIOhL3eN1kzX8VYuEnc+jlaRLtPG/lR5INXByp7AAP71bOQC0LcvhDw+fwe2QbUxhFCIfwc375Fpxx7pBbvuG0lsbY/KyXhLuf7QINzcLFSn2/SgJEQ7fkiWABxCBkapARgjoM0/jLbJFAuAyfDphU564+Oub4gKSMot/SpDYEWVVJ0JJ+Jj7WJQLEfAvOdggkDvg/nplGG7YTmatYkhUfWD+dNdyDvMkTF+/AuPCNvGNzvf+/lG6akKKvRqc2EPiZsz87fDY9DDNcNRS1OG/CtHUgrxPX2NjN0Z8eZQKP4HRQsQ2p8MF4+f0ju/n/88smVs8fkl0XGRoYpYVL2xf/Teb2JZF9fSLi0l9jzvgY308IC+YEMWFu2qY3TEvPOB+SxU0DC96RbrQUMck6lKZPgTxBnNT4GGQALCpjiBRe6FbnPTafKGftTGvK20ZpssI0XGmiZHlBXuAX8NNmMUIKURrBn+FI7ZWu7bew6UHmscP6bKGQwFDqmJzSVNP/pkZzkMwsP3yfJKvDCitfeKkbJ4+FpoeZhn1vv785/OTWBCbd3MYYC8Jx3AEOwBq8vCCveAg2rHyzgZNYQLejknW7Z0k9Lked8dfdK4m60NXxuJidO6Wm0l0LAVpfQh2H51aXE6eAr6BoXtz46SfZjKxG2R81qmq3cTOg2x/da4TioCBUD2d3apgy45Dj61KOlnPZaNQKAynblLXHba6R5HGPecV0q8oIeXY1VaMoMKPb6BewBHe8gt59PGgY9L8mNjtTX19d4U/mwH4hQfH8E3qnowL+ku05t0JHNABY0lGNwU35yi87Xhbk5xWwmpDjANcgpO+2M4APj3J/IUgpTN1omiOfrSej+9KkwnEXB59jZfo3eT4SvQAGl43IQgoIkOkLLztudLIXZ4exgA8URjF6oAVUIBBOIFRMN9jOKAekEd5vXU0m7eqgOREV4hNCUtdKz7jEd6+HHNBCQjJAm+vrFgrBLXCWi1r25ywPlbjgBboFIDNx49c1VS2iwgIgCvpiFHeuHbeaNkXpBBV8p6ghi+x0X5t9p0UadBhvwBaQdTGNxpGZc/RZ5VvwkTp8P/0hSvCKdZT9gf9dQwGPllYCbmzEg+HFikIHfVcS0sUgE8N60Q9KHsDhJSTCAhEzELr1AXc9IdPPNVYTl5tDGrg1jcpnyuyHJzz7T0g1bnAbIOKzumI2au4NPNiMR+OU+kwjcWXDp1czS2cMUt6fN+jejzlhfBTiiVMzSZ6jQ/hyNMT0WXVftvPGEKyd/hPkTFpewtZhinOxB9YIp3N7CHo94YsgeftgAAcYt66VR00kq7p892zQIexMsLlu4eNlJGAsVyxW/WbjkPOHNDA7N5ezBKAAAA"},{"id":"novels-43","title":"أرض النفاق","author":"يوسف السباعي","note":"رواية ساخرة تتخيل متجرًا يبيع الأخلاق، لتكشف مفارقات السلوك الاجتماعي.","moods":["social","classic","fantasy"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-44","title":"أنا حرة","author":"إحسان عبد القدوس","note":"رواية عن فتاة تبحث عن استقلالها، وتعيد التفكير في معنى الحرية ومسؤوليتها.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRoQFAABXRUJQVlA4IHgFAACQHgCdASqAAIAAPwFwr1GrJiSiqRY82WAgCWMAz+L39ka3Nvrl96g1pX0Bzuvemil3Q0SvsAZC0ABDXfrsiSd8p+brYlQRNlVe3z0NzWz3oYE7YQ0n4dz7V1G1K2w2M9mdnIRcENMdjZUM593yEPw0Ud8vISOg+TPldEe+1b+fNiv4OAV0Wl4HiNYoBuGVlrA4+fAlzB3grTjlCX9RBXiy1rio1HzQa0DqdwqrnoXL2TPjIplGs7xeQS+DQ1wCSI9cj63rrb++WyP5lZxLxbCvNFHw2pddUnitlVZ4dRiaWtgbS6ndGGUTpsUWa3fJvqEYXheXv6oG5rcOgdwAAP70Lgzq2cvCKzEidbwK54Rn3Pp2ZKOkGSI8vREHStzPWA637rs3mzzax2NEEr1K1UkQ2vqfOej2z7z3j6sxNbHxzSpH+LzFqCFGMJYg0Jo1pt1P1oFKWmZrsI5txtVgjRxNm85VQIo9EEPGbV8iYzGSePaYvIhZ/n/dlsLn8GkdM1AvDdcpYPQeZYKMBkhKaMQkQrP9iO0+8X59hAsgWVGWJ0DAoWIBu+kcP9v2G1XHsC3REnY5vRAOddakPcS7l8k6kP1/r564V/HQKGBymGtWcgBRgSkkf5w/MhNhoDCN0GguoJWExNMu4MQLwllM25v1kgGMzTPy/xsOY3fr36SmX97iwagzp5ATJAInbgsqfG3YZwU/66QlMeNAHvr39Fl/IzTKHzkT3VAbvHYaHMNmzvPQqbPUEdNSsqHeZR+XAGKVYxKADRiBxdsIgb7SMtM6FOVjoSUdm9uZeCUBXYBj9gXEUxEpTMtGeONh9H6g5ie23L+1oO4pnTRaxNyLJGSc2rpWCulIP0mMy7u8QJTjZyl9XvKJJTjjHl7i2xZLfeZBtganmgxok7/tKrmqVTTpfHejiZUBfvU9LuwlicZJHD1JXK2IxHEu9NOcHn4glfzMd9l/tqhvwrZ+qm9V0D4UJUp2/ft8vtnS25fA1HNS/Shal5BEZeBmZTsRb5tlE3552Nh5S0YVaJ0Y9XX8RxA8fx3i3RspC4JoC63bfma1QbjTar4tmYXQI5Bqqki5V0wNaedKh91mfue0RRTRTKPmL1ylwUyiiGq5XOZpGCe+jrBBcjruWZfy3kd1u9jjqZWwjWm+mvXrLPzaoUctHwnZc5PE7/t9H/TjHuIASvRXoX0VR2Sf89UHIlgc8BbJ+pLIU8BqJLhC63FViazR5+G9hLkKHP96NbWqLap0MIihAarKIwpOrfAe7RtPSy4Wyft+WjLdyRZWSyuJTDWJHz0EOoAwmhK0Se6SMUZbV7ARBkRSLj5VGdgXfYL5NsuUWCXXhYsRrUq0lvUZMQvtiycm/IiEV6PIDFCqBDDanHcE8AU3v21OEQPpTzSNeP7+GUiurMMFPxg0nBhwO/yXHWyklp/gulcEnOtATzELJwsGRfCY/Lwe7U6D2SCl2k8dtcbxJtwWmF6zmKAbT/8hjjnUS8rpwOJenC5J5MVRoNXDSRQkLHb+C7UQQK3F7Y8sQLFeHnOVwF1op3Dzkc7JJDjZrNxAsYVGnLiOwzzgmSMYpMFTfy0B9l6tg2II2/l/+1vVXC1GUEe35TdCrOD6WXESy2znm3syEdDqIrDQVknygR2Cj5Lpsy7TqT9P/HlTOIqCmBmspORVUKe55O2O01hyHBal6+BKntKF1cZoVA59TgSFmsmIoO3PiZIcR2EcxkHUBcv4vDlkg0IuQUYffmUsUz646xhwYbl6FKHy6mTzu0y5BPsuWuY0DTx5C0rIF/TjM8GFdTagNI3MKCsXL9tY/HXRaMUtIM0WIAospTLOsLeUn3ZyGtH8IlXOezGmtttgefttjEAAAA=="},{"id":"novels-45","title":"لا أنام","author":"إحسان عبد القدوس","note":"رواية تستكشف الغيرة والاضطراب العائلي وآثار التلاعب بمصائر الآخرين.","moods":["mystery","social","classic"],"coverURL":"data:image/webp;base64,UklGRoQFAABXRUJQVlA4IHgFAABwJACdASqAAIAAPvVmq06qpaQiL5Y/gVAeiWMAy+XIscrgTMB08bTqeKErcyE0A5QVSv3kqLIHBTROpaUBROC9B76Yg51t0DMIuQhfePDrdLyJ7IoEWT363SZ4QEw4xus3iMrA6EWeYpCht0HQk3hF21prHR1NSN8DfU0+Ux9OhjV7ZIvDmswrs4H7raBSIVVPjFdVXKnbjAWP9LuxfVkkXXLezdSovTDlHwp9qrzS/Tj/ww5O/r9MZvH71NTPZX7omoN+Oa6FMCoOwGtvbWhf/HgV9DG4O98n/+oqAobrRBiSh2SPwlhItapENUEGafg+/LR4ITTzyBv8tJtVpvZDe2z3ShvrQSqEyfJXpmQHEijXaOPsDNLgCFc1wGTro7nV/iNy98Cx0xrfLiAA/vX3jWr8jTHftaBkW2mZ8YFMZNICkV16h/y265T102aF+iXInBAiIgrLWN+RiZNCRyTCY3Aw1pTUeEe77JFG/ukem3dDoh1z3gRLbb/ALVC/9maSr6tK7fL0131rFhAAzTEWkQLb7w5V2Uqkk151RqePPJebXvFH5Xsd7U4yM6rLe/FXbvgfOeUaSJApGctkhRF2DTkgr/uf6LDI/vn1VoaHh+YxYW+QUwkAvr29EPu6FpcRYpiGZaMAp6S8qujup6sOhKm1+ucioQ/Mc/GtwuGP23I+c/BI8Z/bwtqSwevLHYYpmpBVbOxKjkk/S5bhTmnIJGXLi+Mugr3LJASRWDqLmC2sjywTuAaqUvXS6ipFVqOfPDooFakpYPVbUbXJSdAKa5uZAHC50687Jmx3YEASz3aK68StJZTu2M+41NsL8lxfv5cJd1WD0SaEykcoxveki5JuPYc7GWtFgDN5YnXRxfc/rLVSqSwnzAjLnwGibkBKwcPL/xeCQ9/kPYzZbm8HRde5ML5onm30Ld5rr2+X8JXMcnl1fEwWfReH1xUvrNIbC4tmmkB4LV3tNwq6duofbkpcq5bYLPVX0D8kEaAwQlKwjQJeWJ3vsroyxjq+g8yShIKDfYjfnYPHmBWMBIgznierHGB5rMIjX0MBDXjqaS17U71EMj3wxYEGA5wxU7PWttFV/yrfPZOTZsYrZWUcCFcXn0622WGMW0VYAfB9Wi+gvyPqF5Wmg965U6jhAwuExGePrT6bhSQoeF7rk6chpf8Ateq31lMey3QkBlJBBmeU3YRMf5yQ0kzAkjaj5StcJLe8r7mT8FUtYyHQlOHtD1GLC5Fbq6DSc8qwTwufrpX9InqbY38NnvGywMMPCUemOpj205DScsvTbSwoEZxy7oVCpmkz5CMlp7YVnaNy5EwPmefIr/FT2FPs5HFHhHN+DFfoegIa/jqZovTMPbe21kmDPLxGjw/nLKA5Bw7yuONeZ2Clh1xQ58ZrhfC9QjAg8S0wsZjhI8oF/2IbkDD9c8tzJVajY73PEyQdeqVuMcgd3+XWE8uCRrpDXRzPNDAjfvQoDhugm567t6uKZQ38y5QgYPjWr/ZTUc5jn2bt5OQDagmt6GGiyh9M5Ks1ohzC5f3cuUTT8IjinVPkFRbh95JAmuvepsx8JaLS8mzXMGE0lddPNZIP5Rns3cY6fk+d/vh8oJXbjuG7S7Bxc+HNj9+rQwZdxmxR5M6Q37/AIuiGBIBwVImpp4xta8nYIDoy8fyZ6mDhy3oFgK3PpNW7L2nyOdtejaKz7AeTA5QzGLwrg+2kjaACDON39mjGk7nGdYDg/CCLHj65oLuLULoK7LPrm3rEewR1C6Ye7ZSYqc7mbAuh9dmvw+YzDOKKsxSf4Ob72m1x6U06MIi3C3UIdARUuOiyB2wmKpKwkAzLOH9bTiRK4C9DMm7HAPamNvzmxzrqqsoAAA=="},{"id":"novels-46","title":"الزيني بركات","author":"جمال الغيطاني","note":"رواية تستلهم مصر المملوكية لتتناول السلطة والمراقبة والقمع.","moods":["social","classic","historical"],"coverURL":"data:image/webp;base64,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"},{"id":"novels-47","title":"اللجنة","author":"صنع الله إبراهيم","note":"رواية ذات طابع ساخر وكابوسي، تضع بطلها أمام لجنة غامضة وآليات للسلطة والهيمنة.","moods":["mystery","classic"],"coverURL":"data:image/webp;base64,UklGRmwFAABXRUJQVlA4IGAFAAAQHgCdASp9ALQAPwFys1GrJqUnqVZLaWAgCWdu3V5H5iCp9SmvS8Se9eWj+j81dLvNS8nsMWfhSOkMpLvmuuCXfoDfYS7BOG7nq+GgqcEQGIkV+OghBdIiSpVKNw1BxzNl35TU0CvwLoLbD8aexVMLZOPGYSCoW4ucyywmscWZ3SsjvrI1u79QJbG4/4zrVwREmR63rc1HwrPYj74mTcQziS9TW966j0EisqecrUt+ZBzgOyL8QPt6GfMm6SZPYc3UvBn66ACi9i0Sc2O3nYmrb0DMXZFWSacOM2l6JL18uLonCFz6OSVH6SwCuuneQKf91X9bVdh2LEAA/vECz1pEIPZAzcDUkaF+L0obJFwaiFDHudA759BAu8x/8h9jjAd72fzPGR5tN9mbTbISEyk9DNx+GZdioxoxwpPYqVHVzp1mSgG/xjuECs0/LrTYLmRPLj86Z8VJ3L+Es6vremfBxGboX3UZAR4XdZBaKBeBtzUiIJzLq6N1+GRh9ikLF60fz1uvrmiRiKQOG8hXAPMNB932fw4P1o1wLNeSuCWEACk8K1gOimS0QT3CmDqaocls5R1noBZj0S+4pTuVFMkUEqBNs3sc0veBjPfu2DEolknco800UzZ6zcT4eyWTLnCICnHlQHxPUNDPf4/WNPIZW8C+DMar7404cH/piclOjLhF4XV1RTkWAGRhbEVbcIgMRrKtTjvXYitAbE8TwTM0rb6ZoQo6voPDGoLKL8rDxw1g9hqcwzLH8b0wUqqOce+eYdORU8qQEHzQSbbgVYWhNurfp/JByymX4tP6uNKN/YXNo+9bWhlbJONGV2xmYz6yFBejWqsKKvsE3leoIQYeCP92hYAQzjhv/754sCI4KR9rOrJdobqppDt+x/Dyno9VaRVfHMHkLSBSzma/mdil/p0bMF9EU4I6eSt8OGl5KvDiuoRh7Awu/nvc1s4XXIDiNi+AQqE4ySVckTOLEzGfgQxP3IIPfPz/lDDeQKWYJleZeIQ2+Lqv+983UoOuiqPjOidDHozoXIhtDj5BoPI8cLMkEAskoxGH21tbdapyZ4olHKEXTtDY8xos11TZvrD2GohPjnElpmF28furGplAr18nonFqt02p/p2p2q2BwmDYCxmWtFTh1jtynaCuhZXIbSl3GbFXdBJe+xx2UWFRi1nQXEo/qLIj6rnhQKsKTOO0jFxBwtDixS/lpafKTHBr29OAeryBs9/6sZYfy65qSxxOsdJj5j2p/JAYsfUVOgjt7VQmVzNz1YVl7bYLsUMLId/TbFGoF20/9qxeda0m1zDQhIQHeTOaL/WKNB7lI4PGdu4kTgwB/ZzLO1bHcZ9mhBcg05CfFMg1bkU6rNG6feYT/0P5OmJn2dWuAR89YqJGDleK7ezsUdFmrAN4BKumI40tsoITKifnlWcZj/DSPSzmkx+6y9xoF87baTq/JBZd1pFb7bLJxGtTddqI3kLqw+0gFkGYPtrK4tI09l17RILtvb8lMOe6NSUTKoykIycGm8dcB041p5eNm0ASffQv301wtNb7iP+vJHT2eZHm7gruw2El1H8DtTBkr4+lP0tzvC+suslSs13ZcpHk5AxkK1HQbn1XjIhaaAJkGmsiKOWzSKUcbNvYWprc2devynw2mKGCZza+GMeONP2tKGDh86L8XpvSZ0uWuysn2Z2N07E3P30DYcFKC+QJ/n2DioJaQpv/ZjwYrL7LYgONPQGnZQj8qPqptLk7sWko+hl9eaPQtzpP/tvWWZPasDOav+xpg17ZmZNuSoB4gasV5MT+u+A6fZADYE2ODCIikZB2yXLyIqM3oCRgDzpxJmiYAA=="},{"id":"novels-48","title":"ذات","author":"صنع الله إبراهيم","note":"تتبع حياة امرأة مصرية، وتربط تفاصيلها اليومية بالتحولات الاجتماعية والإعلامية.","moods":["social","classic"],"coverURL":"data:image/webp;base64,UklGRvAGAABXRUJQVlA4IOQGAABQKQCdASqAAK8APwF4sVQrJyQspvQ7AZAgCWNtjA/hAQs7YmuDmdcN9Ru1WlPWTp+mJ7hrAluEZRrnykOW5/JiYUtOO5QB70355V3kiVa/xc9tjULbnmspw52nNWZfhdlJMJjh4eeCK+RSssRD9GUhI0WMgwqhHRUwUuVUQa421IvpEOw7VybMjrVoBhj5kuNnJyTBmRxihJIKAfbhD3NciE56npySQp/T7I3NQyob7UjqT2+kUya4wVHbSfgTn2OQamaml2MQg35/YaHuXprIX9oh5PNHiSxjg0faVSjd22PZJAvqvXxmtOlKMHccwVxlwksCGq0vm7VFNBSzq7RM1G9wP7zlCGkRSrGET9QVH+8Lk1wJX00zYaAuUpSnQPX0q+aMbgLLoUc6Zi2Ih3p5AkgaVZz65ulfK3ocVidECr+Xl/A2HVUkSdnQq8dcb9Ov+AAA/tKU79tFn6vqyHTGG5uD4itJYZlnHaXhC2nuvbRrMI+oQCQcnwTiE8KNDbDYrhsuEr2+Tfy3KQqs+Fv0cnRwqdC1hWJ/TKc0Oo/XN+srlbLWLkxkzfxrp63tMuL4bWc8TpgLWyXEit1nhsFP8cxFhC9nnc45GLQntKKukV9W6f/rdAS/tO6eUFvqqNkBMjhBdjL1qy16t+EsOR4hUM1VagMCThMuXLOk0zHreeFWRypQOGOITqU9Y9BqVRI5pUUYx2DSPiK5FHh/NKiyLLZx71k5ofufJ6xR5I+FOdgksntljgxycdOio6z532vbQUAAEYFl6RQlkRq3nK0TDP7y+db5zmo0PAyLvJGmnyab6vNNzkiPL5CdU6nFQpJG8lh33e/EDrdm9a5wuQm3RC7iNcIUvSeYYN3+Iwm36lD5jffGdCiKgB1DJb5Husmk3Bwv2RQq3DDfLOIBjqAtz3F1utuSUq9IVfpSV5QjmGxA0B/02oF96zf/8BlncefOSccqTETmBBtU4GXxiCRY6l/xcySlExgFGbmdVLRuIr8DhCGrUYnZqM9jl2pHIemSrzgF7twEwrnlKdKi1SI0ClVo0biZEYJfvQnQx5UDGsA3RIdDOTz0Xor/qX/X/iNw5GkqGgnTK/lqzbF82XchgSKSZkpbDT4ZYWFJ3JrOIYyTvQt3LnvXvReg/CnjuJpTrZn25QkXsJ9l6pJg2DCvltXB+LJmn50ux1Lihe5Ikd/U4sW9Q7DgF900YcJdNATiaD4yfSoKRhoDOC3fMSGcoS/apWYev7kTjeJWqhTuoa1lC4K+Gmy5TgbEK124sHRYV/ru1vgR3e4GUo3KPf1bgnTb1HD4CfhljZFhHrZH3RIt8JeWJo7tAGNOOSMFKKLaFBHyzh48m3ffoH9KUaWe3M6xP+1KPqp0kL6ltBdeKzmr2u9JpqKVKVCD0Nu/oVQG+LNKqPaUpMIQDAJsSTsJED4FUqmab/Q6HAizNFmyPymoC0xk1/QA6iY7pXYO8TPGXOgPpffaj/ew1kMsGry/VH7FZIhghJn0hgC0KGDPomvRj775jt0DPtSh0dTtUcIkqztzdbGj2wQdevHtQ8+Bl/djA6PLyizRQpiEh7H/zJKA911sZ7Flw8W1PRlqzof4n3CoafCVzQHY1znaKpij483DqEzZOdEVejNeZzsU2MZY8Y0ZvNJKIAEoQl359XOupIXlnq6lAG2DwATgEzajS07Yuel+OMPzOMTioGajcQzisbzdzeBZmfQMnhl27OuKzgSW82byJ1Rh3mrw6EAzogSh/F4xD0Wvf9OYT56p+YYfAnkIXtXs4bclEN7Obpoh1EcYmUccAHh2E5RQ+J0xK7cfeabwBa+J2V4bQNS9COBrejmV6ZLxVqf7JWig5ooTF72SWRYjf1vHkgDiDtHoaMcOh0y4g+XNvAucimIgY3BiAx3ZwmBfCx6efGFK5RhM2egshmZ2DnadQ+dpSiMmk2YeAPeTVytqjX9MTSocTYSuL6EijR6Pbi3PKiyEr4k8JFToxqjuTUQhPdRV7GBGMAnAuDC9IRVqwzWpmpZCuugKdyMIHU2LCTbrqtcgYwxBHOh0JAPEe36DnthDUjzd2ZoQxdo7a3z1DQ3ajqnLXPk67y/CN69wfNPh7Oc97Rp92wzCi9R/hpLD0StPZvm63CCqRRqXXEHJx/Hi0TyEQ3a7KMp2RuZcw0dB7nLKJWxa9kE+E58pKavTvMGhRF+IYCHHIQC6fQ38BS6lyUIsTXNfs702cPHe5ScBTl3Rb+IHTtWBu/K72TL1X5HIN8+/0t2w1qqyLzC/MGeqr8K7+JQWzXr3tmfhJdlAK8CTkDhygBFrbtv0Ytjyrq2Da/Ww8YuWrSaHlhSZ7y5Yqb/FTh0AAAA="},{"id":"novels-49","title":"واحة الغروب","author":"بهاء طاهر","note":"رواية تدور في واحة سيوة خلال أواخر القرن التاسع عشر، وتتداخل فيها علاقة الفرد بالسلطة والتاريخ.","moods":["social","classic","historical"],"coverURL":"data:image/webp;base64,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"}],"moods":[{"id":"horror","label":"رعب","count":4},{"id":"mystery","label":"غموض وتشويق","count":5},{"id":"social","label":"حكايات إنسانية واجتماعية","count":38},{"id":"classic","label":"كلاسيكيات عربية","count":27},{"id":"fantasy","label":"عوالم خيالية","count":5},{"id":"historical","label":"حكايات من التاريخ","count":9}],"articleVideos":[{"articleUrl":"https://www.dr-asmaa-fouad.com/2026/10/blog-post_515.html","articleTitle":"رواية \"النهش\" لشيرين هنائي.. عندما تنهار الأخلاق وتأكل البشر بعضها بعد الكارثة!","videoId":"w972yi3VB-g","videoUrl":"https://www.youtube.com/watch?v=w972yi3VB-g","kind":"book-discussion","label":"مناقشة رواية النهش لشيرين هنائي","evidence":"Exact video ID embedded in content of this published feed entry.","channelIndependentlyVerified":false,"inExistingChannelCatalogue":true}],"videos":[{"id":"HLeP6oD1TYU","title":"أسرار بئر الحرمان لأول مرة! 🔥 | مناقشة تكشف ما لم يُقل عن الرواية"},{"id":"VrV-hdchbug","title":"بعد 100 عام.. اكتشاف السر الغامض في رواية المسخ! 😱 | فرانز كافكا"},{"id":"KsT94zQY0mQ","title":"بودكاست رعب حقيقي.. 6 أشخاص وكتّاب رعب يكشفون أخطر حكاياتهم!"},{"id":"t8mm98CGOVA","title":"كيف تختار دار نشر ناجحة؟ أسرار لا يعرفها الكتّاب الجدد!"},{"id":"xyXz7aPQKJY","title":"كشف أسرار الغرفة 207 | تحليل رواية د. أحمد خالد توفيق"},{"id":"9I9UV9fZDno","title":"مناقشة جحيم العابرين.. الرواية التي حيّرت القرّاء | أسامة المسلم"},{"id":"w972yi3VB-g","title":"ماذا حدث في شلاتين؟ | مناقشة رواية النهش للكاتبة شيرين هنائي"},{"id":"5Xt3MCsJSt8","title":"كفاح طيبة لنجيب محفوظ.. حين تحوّل التاريخ إلى ملحمة وطنية"},{"id":"3N22ClbGRUE","title":"هل تستحق ماجدولين القراءة؟ | Bookast مع د. أسماء فؤاد"},{"id":"uiS7LT94mKs","title":"نادي القراءة: مناقشة رواية فتاة الياقة الزرقاء"},{"id":"skLnvTpFvrA","title":"إسلام عادل يكشف أسرار الفويس أوفر والروايات الصوتية"},{"id":"iQ9xWIwZVGE","title":"عمرو عبد الحميد يكشف أسرار عوالمه لأول مرة | لقاء خاص مع د. أسماء فؤاد"}]};
 function normalise(s){return String(s||'').replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();}
 function bookID(book){return 'book:'+book.title+'|'+book.author;}
 var videoBooks={'بئر الحرمان':'HLeP6oD1TYU','المسخ':'VrV-hdchbug','الغرفة 207':'xyXz7aPQKJY','جحيم العابرين':'9I9UV9fZDno','النهش':'w972yi3VB-g','كفاح طيبة':'5Xt3MCsJSt8','ماجدولين':'3N22ClbGRUE','فتاة الياقة الزرقاء':'uiS7LT94mKs'};
 var bookVideos={};Object.keys(videoBooks).forEach(function(k){bookVideos[normalise(k)]=videoBooks[k];});
 function node(tag,cls,text){var el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
 function link(label,url,external){var a=node('a','af-reading-link-v22',label);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;}
 function coverFor(book){if(book.coverURL)return book.coverURL;var img=book.coverSelector&&document.querySelector(book.coverSelector);return img&&img.getAttribute('src')||'';}
 function saveItem(book,cover){return {id:bookID(book),type:'book',title:book.title,author:book.author,cover:cover||coverFor(book),reviewURL:book.reviewURL||'',videoId:bookVideos[normalise(book.title)]||''};}
 function saveButton(item){var b=node('button','af-reading-button-v22');b.type='button';b.setAttribute('data-af-save-item',JSON.stringify(item));b.setAttribute('data-af-save-label','احفظ في مكتبتي');b.setAttribute('data-af-saved-label','محفوظ — إزالة');return b;}
 function coverNode(src,title){var box=node('div','af-reading-cover-v22');box.setAttribute('aria-hidden','true');if(src){var img=node('img');img.src=src;img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',function(){img.remove();box.textContent='▤';});box.append(img);}else box.textContent='▤';return box;}
 function init(){
  var list=window.afReadingList,dialog=document.getElementById('af-reader-library-v22');
  if(!list||!dialog)return;
  var choicePanel=document.getElementById('af-choice-panel-v22'),savedPanel=document.getElementById('af-saved-panel-v22'),results=document.getElementById('af-choice-results-v22'),savedResults=document.getElementById('af-saved-results-v22'),mood=document.getElementById('af-choice-mood-v22'),form=document.getElementById('af-choice-form-v22'),count=document.getElementById('af-choice-count-v22'),mode='choice',returnFocus=null,previousOverflow='',lastIDs=[],lastMood='';
  data.moods.forEach(function(m){var option=node('option','',m.label);option.value=m.id;mood.append(option);});
  function status(){var e=document.getElementById('af-library-storage-v22');e.textContent=list.getStorageMode()==='local'?'اختياراتك محفوظة على هذا المتصفح والجهاز، من غير حساب.':'الحفظ الدائم غير متاح في المتصفح حاليًا؛ اختياراتك هتفضل خلال الصفحة المفتوحة فقط.';}
  function syncCount(){var total=list.getItems().length;document.querySelectorAll('[data-af-saved-count]').forEach(function(e){e.textContent=String(total);});status();}
  function activate(value,focus){mode=value;var choosing=value==='choice';choicePanel.hidden=!choosing;savedPanel.hidden=choosing;
   dialog.querySelectorAll('[data-af-library-tab]').forEach(function(b){var active=b.dataset.afLibraryTab===value;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active&&focus)b.focus();});
   document.getElementById('af-library-heading-v22').textContent=choosing?'كتابك الجاي يبدأ من هنا':'مكتبتي';
   if(choosing&&!results.children.length)recommend();if(!choosing)renderSaved();syncCount();
  }
  function open(value,trigger){returnFocus=trigger||document.activeElement;activate(value,false);if(dialog.open)return;
   previousOverflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0;
  }
  dialog.querySelector('[data-af-library-close]').addEventListener('click',function(){dialog.close();});
  dialog.addEventListener('close',function(){document.body.style.overflow=previousOverflow;returnFocus&&returnFocus.isConnected&&returnFocus.focus({preventScroll:true});});
  dialog.addEventListener('click',function(e){if(e.target!==dialog)return;var r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  document.addEventListener('click',function(e){var button=e.target.closest('[data-af-open-choice],[data-af-open-saved]');if(!button)return;e.preventDefault();open(button.hasAttribute('data-af-open-saved')?'saved':'choice',button);});
  dialog.querySelectorAll('[data-af-library-tab]').forEach(function(b){b.addEventListener('click',function(){activate(b.dataset.afLibraryTab,false);});b.addEventListener('keydown',function(e){if(['ArrowLeft','ArrowRight','Home','End'].indexOf(e.key)<0)return;e.preventDefault();var next=e.key==='Home'?'choice':e.key==='End'?'saved':mode==='choice'?'saved':'choice';activate(next,true);});});
  function bookCard(book){var card=node('article','af-choice-card-v22'),body=node('div','af-reading-card-body-v22'),actions=node('div','af-reading-actions-v22');card.dataset.bookId=book.id;
   card.append(coverNode(coverFor(book),book.title));body.append(node('h3','',book.title),node('p','af-reading-author-v22',book.author),node('p','af-reading-description-v22',book.note));
   actions.append(saveButton(saveItem(book)),link(book.reviewURL?'اقرأ مراجعة الموقع':'ابحث عنه في الموقع',book.reviewURL||'/search?q='+encodeURIComponent(book.title)));
   var video=bookVideos[normalise(book.title)];if(video)actions.append(link('شاهد المناقشة على يوتيوب','https://www.youtube.com/watch?v='+video,true));body.append(actions);card.append(body);return card;
  }
  function recommend(){var selected=mood.value,pool=data.books.filter(function(b){return selected==='all'||b.moods.indexOf(selected)>=0;});
   var unused=selected===lastMood?pool.filter(function(b){return lastIDs.indexOf(b.id)<0;}):pool;
   if(unused.length<Math.min(3,pool.length))unused=pool.slice();
   for(var i=unused.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),temp=unused[i];unused[i]=unused[j];unused[j]=temp;}
   var chosen=unused.slice(0,3);lastIDs=chosen.map(function(b){return b.id;});lastMood=selected;results.replaceChildren();chosen.forEach(function(b){results.append(bookCard(b));});
   count.textContent='٣ اختيارات من '+pool.length+' رواية'+(selected==='all'?' في المكتبة':' تناسب اختيارك');list.refreshButtons();
  }
  form.addEventListener('submit',function(e){e.preventDefault();recommend();});
  mood.addEventListener('change',recommend);
  function renderSaved(){savedResults.replaceChildren();var saved=list.getItems();
   if(!saved.length){var empty=node('div','af-reading-empty-v22');empty.append(node('h3','','لسه مفيش اختيارات محفوظة'),node('p','','احفظ كتابًا من الترشيحات أو نافذة النبذة، أو احفظ مقالًا عشان ترجع له بسهولة.'));var b=node('button','af-reading-button-v22','اختار لي كتاب');b.type='button';b.addEventListener('click',function(){activate('choice',true);});empty.append(b);savedResults.append(empty);return;}
   saved.forEach(function(item){var card=node('article','af-saved-card-v22'),body=node('div','af-reading-card-body-v22'),actions=node('div','af-reading-actions-v22');card.append(coverNode(item.cover,item.title));body.append(node('small','af-reading-kind-v22',item.type==='article'?'مقال محفوظ':'كتاب محفوظ'),node('h3','',item.title));if(item.author)body.append(node('p','af-reading-author-v22',item.author));
    actions.append(link(item.type==='article'?'افتح المقال':item.reviewURL?'اقرأ المراجعة':'ابحث في الموقع',item.type==='article'?item.url:item.reviewURL||'/search?q='+encodeURIComponent(item.title)));
    if(item.videoId)actions.append(link('شاهد على يوتيوب','https://www.youtube.com/watch?v='+item.videoId,true));var remove=node('button','af-reading-button-v22 af-reading-remove-v22','إزالة');remove.type='button';remove.setAttribute('aria-label','إزالة '+item.title+' من مكتبتي');remove.addEventListener('click',function(){var index=Array.from(savedResults.children).indexOf(card);list.remove(item.id);var target=savedResults.children[Math.min(index,savedResults.children.length-1)];var focus=target&&target.querySelector('button,a');if(focus)focus.focus();});actions.append(remove);body.append(actions);card.append(body);savedResults.append(card);
   });
  }
  document.addEventListener('afreadinglistchange',function(){syncCount();if(dialog.open&&mode==='saved')renderSaved();});
  document.addEventListener('afreadinglistready',syncCount);
  document.addEventListener('afbookopen',function(e){var book=e.detail&&e.detail.book;if(!book)return;var match=data.books.find(function(b){return normalise(b.title)===normalise(book.title)&&normalise(b.author)===normalise(book.author);});var item=saveItem(match||book,e.detail.cover);var holder=document.getElementById('af-shelf-save-v22');if(holder){holder.replaceChildren(saveButton(item));if(item.videoId)holder.append(link('شاهد المناقشة على يوتيوب','https://www.youtube.com/watch?v='+item.videoId,true));list.refreshButtons();}});
  function canonical(){var value=document.querySelector('link[rel="canonical"]');try{var u=new URL(value&&value.href||location.href);u.search='';u.hash='';return u.origin===location.origin?u.href:location.origin+location.pathname;}catch(e){return location.origin+location.pathname;}}
  function videoFromURL(raw){try{var u=new URL(raw,location.origin);if(u.hostname==='youtu.be')return u.pathname.slice(1).split('/')[0];if(!/(^|\.)youtube(?:-nocookie)?\.com$/.test(u.hostname))return '';return u.searchParams.get('v')||u.pathname.split('/').filter(Boolean).slice(-1)[0];}catch(e){return '';}}
  function articleTools(){if(!document.body.classList.contains('item'))return;var article=document.querySelector('.post-body.entry-content'),heading=document.querySelector('h1.post-title.entry-title,h1.post-title');if(!article||!heading||document.getElementById('af-article-actions-v22'))return;
   var url=canonical(),image=article.querySelector('img[src]'),section=node('section','af-article-actions-v22');section.id='af-article-actions-v22';section.setAttribute('aria-label','احفظ المقال وشاهد المناقشة');
   var item={id:'article:'+url,type:'article',title:heading.textContent.trim(),url:url,cover:image&&image.src||''};var tools=node('div','af-reading-actions-v22');tools.append(saveButton(item));var saved=node('button','af-reading-button-v22','افتح مكتبتي');saved.type='button';saved.setAttribute('data-af-open-saved','true');tools.append(saved);section.append(tools);
   var videoMap=data.articleVideos.find(function(v){return new URL(v.articleUrl).pathname===location.pathname;}),id=videoMap&&videoMap.videoId;
   if(!id){var allowed=data.videos.map(function(v){return v.id;});Array.from(article.querySelectorAll('iframe[src],a[href]')).some(function(el){var found=videoFromURL(el.getAttribute('src')||el.getAttribute('href'));if(allowed.indexOf(found)>=0){id=found;return true;}return false;});}
   if(id){var video=data.videos.find(function(v){return v.id===id;});if(video){var card=node('div','af-article-youtube-v22');card.append(node('span','af-eyebrow','من القراءة للمناقشة'),node('h2','','كمّل مع الدكتورة أسماء على يوتيوب'),node('p','',video.title));var action=node('div','af-reading-actions-v22');action.append(link('شاهد الفيديو المرتبط بالمقال','https://www.youtube.com/watch?v='+id,true),link('اشترك في قناة الدكتورة أسماء','https://www.youtube.com/channel/UCQR_FQtZPf2EHxHyvGrnulw?sub_confirmation=1',true));card.append(action);section.append(card);}}
   article.after(section);list.refreshButtons();
  }
  articleTools();syncCount();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 54 */
(function(){
 'use strict';
 function init(){
  var configured=new WeakSet();
  function configure(){
   if(!document.documentElement.classList.contains('af-app-mobile'))return;
   document.querySelectorAll('.af-shelf-show').forEach(function(show){
    var track=show.querySelector('.af-shelf-track'),pause=show.querySelector('[data-shelf-pause]');
    if(!track||!pause||configured.has(show))return;
    configured.add(show);
    var hint=document.createElement('p');hint.className='af-v23-shelf-hint';
    hint.textContent='اسحب لاكتشاف الكتب، واضغط على الغلاف لقراءة النبذة.';
    track.before(hint);
    // Use the existing control, keeping the real slideshow state/label in sync.
    // This runs only once per shelf: a reader can still enable the presentation.
    if(pause.getAttribute('aria-pressed')!=='true')pause.click();
   });
  }
  configure();
  window.addEventListener('afappmodechange',configure);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 55 */
(function(){
 'use strict';
 var KEY='af-reading-prefs-v23',sizes=[18,20,22],papers={warm:'#FAF7F2',white:'#FFFFFF'};
 function element(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
 function init(){
  if(!document.body.classList.contains('item')||document.getElementById('af-reading-settings-v23'))return;
  var article=document.querySelector('.post-body.entry-content');if(!article)return;
  var prefs={size:18,paper:'white',original:false},persistent=true;
  try{var raw=localStorage.getItem(KEY);if(raw){var value=JSON.parse(raw);if(value&&sizes.indexOf(value.size)>=0&&Object.prototype.hasOwnProperty.call(papers,value.paper)&&typeof value.original==='boolean')prefs={size:value.size,paper:value.paper,original:value.original};}}
  catch(e){persistent=false;}
  var details=element('details','af-reading-settings-v23');details.id='af-reading-settings-v23';
  var summary=element('summary','af-reading-settings-summary-v23','إعدادات القراءة');summary.setAttribute('aria-label','إعدادات حجم الخط وخلفية المقال');
  var panel=element('div','af-reading-settings-panel-v23'),sizeSet=element('fieldset'),sizeLegend=element('legend','','حجم نص المقال'),paperSet=element('fieldset'),paperLegend=element('legend','','خلفية القراءة');sizeSet.append(sizeLegend);paperSet.append(paperLegend);
  var sizeInputs=[],paperInputs=[];
  sizes.forEach(function(size){var label=element('label','af-reading-pref-choice-v23'),input=element('input');input.type='radio';input.name='af-reading-size-v23';input.value=String(size);label.append(input,element('span','',String(size)+' بكسل'));sizeSet.append(label);sizeInputs.push(input);input.addEventListener('change',function(){if(!input.checked)return;prefs.size=size;prefs.original=false;apply();persist();});});
  [['warm','ورقي دافئ'],['white','أبيض']].forEach(function(paper){var label=element('label','af-reading-pref-choice-v23'),input=element('input');input.type='radio';input.name='af-reading-paper-v23';input.value=paper[0];label.append(input,element('span','',paper[1]));paperSet.append(label);paperInputs.push(input);input.addEventListener('change',function(){if(!input.checked)return;prefs.paper=paper[0];prefs.original=false;apply();persist();});});
  var reset=element('button','af-reading-original-v23','استعادة تنسيق المقال');reset.type='button';
  var status=element('p','af-reading-prefs-status-v23');status.id='af-reading-prefs-status-v23';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  panel.append(sizeSet,paperSet,reset,status);details.append(summary,panel);article.before(details);
  var exclusions='h1,h2,h3,h4,h5,h6,script,style,button,textarea,select,option,svg,pre,code,.asmaa-toc,.decode-pdf-widget-wrap,.decode-pdf-reader,.decode-pdf-modal,[contenteditable="true"],[role="dialog"]';
  function markText(){var walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT),text;while((text=walker.nextNode())){if(!text.nodeValue.trim())continue;var parent=text.parentElement;if(!parent||parent.closest(exclusions))continue;if(/^(P|DIV|SPAN|A|EM|STRONG|B|I|U|SMALL|LI|TD|TH|BLOCKQUOTE|FIGCAPTION|FONT)$/.test(parent.tagName))parent.setAttribute('data-af-readable-v23','true');}}
  function notice(){status.textContent=persistent?'اختيارات القراءة محفوظة على هذا المتصفح والجهاز.':'الحفظ الدائم غير متاح حاليًا؛ اختيارات القراءة دي للصفحة المفتوحة فقط.';}
  function apply(){
   article.classList.toggle('af-warm-reading-v23',!prefs.original);
   if(prefs.original){article.style.removeProperty('--af-reading-size-v23');article.style.removeProperty('--af-reading-paper-v23');}
   else{article.style.setProperty('--af-reading-size-v23',prefs.size+'px');article.style.setProperty('--af-reading-paper-v23',papers[prefs.paper]);}
   sizeInputs.forEach(function(input){input.checked=!prefs.original&&+input.value===prefs.size;});paperInputs.forEach(function(input){input.checked=!prefs.original&&input.value===prefs.paper;});reset.setAttribute('aria-pressed',String(prefs.original));notice();
  }
  function persist(){try{if(!persistent)return;localStorage.setItem(KEY,JSON.stringify(prefs));}catch(e){persistent=false;}notice();}
  var resetting=false;
  reset.addEventListener('click',function(){resetting=true;var original=document.querySelector('.asmaa-reset-original');if(original)original.click();prefs.original=true;apply();persist();status.textContent=persistent?'تمت استعادة تنسيق المقال، وحُفظ اختيارك على هذا الجهاز.':'تمت استعادة تنسيق المقال لهذه الصفحة؛ الحفظ الدائم غير متاح حاليًا.';resetting=false;});
  article.addEventListener('asmaa-original-restored',function(){if(resetting)return;prefs.original=true;apply();persist();});
  window.addEventListener('storage',function(e){if(e.key!==KEY||!persistent)return;try{var value=JSON.parse(e.newValue||'null');if(value&&sizes.indexOf(value.size)>=0&&Object.prototype.hasOwnProperty.call(papers,value.paper)&&typeof value.original==='boolean'){prefs={size:value.size,paper:value.paper,original:value.original};apply();}}catch(x){}});
  markText();if(window.MutationObserver)new MutationObserver(function(records){if(records.some(function(r){return r.addedNodes.length>0;}))markText();}).observe(article,{childList:true,subtree:true});
  apply();document.documentElement.classList.add('af-reading-settings-ready-v23');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* af block 56 */
(function(){'use strict';function init(){
 var button=document.querySelector('#af-start-v22 [data-af-open-saved] small');
 function update(){if(!button||!window.afReadingList)return;var items=window.afReadingList.getItems(),books=items.filter(function(i){return i.type==='book';}).length;button.textContent='كتب محفوظة: '+books+' · مقالات: '+(items.length-books);}
 update();document.addEventListener('afreadinglistchange',update);document.addEventListener('afreadinglistready',update);
 var youtube=document.querySelector('#af-mobile-nav [data-af-destination="podcast"] small');if(youtube)youtube.textContent='يوتيوب';
 document.querySelectorAll('#header-wrapper #nav-menu1 a[href]').forEach(function(a){try{var u=new URL(a.href,location.origin);if(u.origin===location.origin&&u.pathname===location.pathname&&(u.pathname!=='/search'||u.search===location.search))a.setAttribute('aria-current','page');}catch(e){}});
 }if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

/* af block 57 */
(function(){
 'use strict';
 function start(){
  // Full original styles have now parsed. Retire the duplicate first-paint
  // rules so dialog focus, inertness and scrolling match fewer selectors.
  var critical=document.getElementById('af-critical-v26');
  if(critical)critical.remove();
  var template=document.getElementById('af-followers-deferred-v26');
  if(!template||!window.afPerfVisible)return;
  window.afPerfVisible(template.closest('.widget')||template.parentElement,function(){
   var fragment=template.content.cloneNode(true),scripts=[];
   fragment.querySelectorAll('script').forEach(function(script){var marker=document.createComment('af-followers-script');scripts.push({script:script,marker:marker});script.replaceWith(marker);});
   template.after(fragment);
   function execute(index){if(index>=scripts.length)return;var item=scripts[index],fresh=document.createElement('script');Array.from(item.script.attributes).forEach(function(a){fresh.setAttribute(a.name,a.value);});fresh.textContent=item.script.textContent;
    if(fresh.src){fresh.async=false;fresh.fetchPriority='low';fresh.onload=fresh.onerror=function(){execute(index+1);};item.marker.replaceWith(fresh);}
    else{item.marker.replaceWith(fresh);execute(index+1);}
   }
   execute(0);template.remove();
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* af block 58 */
(function(){'use strict';
var d=document,de=d.documentElement,mq=function(){return de.classList.contains('af-app-mobile');};
function lazy(){var imgs=d.querySelectorAll('img:not([loading])');for(var i=0;i<imgs.length;i++){var im=imgs[i];if(im.closest('#header-wrapper,#decode-mobile-drawer,#af-mobile-nav'))continue;var r=im.getBoundingClientRect();if(r.top>innerHeight*1.5){im.loading='lazy';}im.decoding='async';}}
function top(){if(d.getElementById('af34-top'))return;var b=d.createElement('button');b.id='af34-top';b.type='button';b.setAttribute('aria-label','العودة لأعلى الصفحة');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';b.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});d.body.appendChild(b);var p=false;function u(){p=false;b.classList.toggle('on',scrollY>700);}addEventListener('scroll',function(){if(!p){p=true;requestAnimationFrame(u);}},{passive:true});u();}
function share(){if(!d.body.classList.contains('item')||d.getElementById('af34-share'))return;var t=d.querySelector('h1.post-title,h3.post-title,.post-title');var title=(t?t.textContent:d.title).trim();var url=(d.querySelector('link[rel=canonical]')||{}).href||location.href;var bar=d.createElement('div');bar.id='af34-share';bar.setAttribute('role','group');bar.setAttribute('aria-label','مشاركة المقال');
var wa=d.createElement('a');wa.className='wa';wa.target='_blank';wa.rel='noopener noreferrer';wa.href='https://wa.me/?text='+encodeURIComponent(title+'\n'+url);wa.innerHTML='<i class="fa fa-whatsapp" aria-hidden="true"></i><span>واتساب</span>';
var fb=d.createElement('a');fb.className='fb';fb.target='_blank';fb.rel='noopener noreferrer';fb.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);fb.innerHTML='<i class="fa fa-facebook" aria-hidden="true"></i><span>فيسبوك</span>';
bar.appendChild(wa);bar.appendChild(fb);d.body.appendChild(bar);}
function dots(sel,item){var c=d.querySelector(sel);if(!c||c.getAttribute('data-af34'))return;var n=c.querySelectorAll(item).length;if(n<2)return;c.setAttribute('data-af34','1');var w=d.createElement('div');w.className='af34-dots';w.setAttribute('aria-hidden','true');for(var i=0;i<n;i++)w.appendChild(d.createElement('i'));c.parentNode.insertBefore(w,c.nextSibling);var cards=c.querySelectorAll(item),dots=w.children;function u(){var m=c.getBoundingClientRect(),best=0,bd=1e9;for(var i=0;i<cards.length;i++){var r=cards[i].getBoundingClientRect(),dd=Math.abs((r.left+r.width/2)-(m.left+m.width/2));if(dd<bd){bd=dd;best=i;}}for(var k=0;k<dots.length;k++)dots[k].className=k===best?'on':'';}c.addEventListener('scroll',function(){requestAnimationFrame(u);},{passive:true});u();}
function init(){lazy();top();share();dots('#HTML997 .lce','.lce-card');dots('#HTML996 .widget-content','.abw');}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
addEventListener('load',function(){setTimeout(lazy,1200);});
})();

/* af block 59 */
(function(){'use strict';
/* ---- settings the owner can fill in (leave empty to hide the option) ---- */
var CFG={
 fbPage:'https://www.facebook.com/nesmet.hawa.9/',   /* Facebook page for the follow button */
 feedburnerId:'',   /* FeedBurner feed name for email subscription, e.g. DrAsmaaFouad */
 youtube:'https://www.youtube.com/@drasmaafouad56?sub_confirmation=1'
};
var d=document,de=d.documentElement,W=window;
function $(s,r){return (r||d).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s));}
function el(tag,cls,text){var e=d.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function norm(s){return String(s||'').toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064a').replace(/\u0629/g,'\u0647').replace(/[^\u0621-\u064a0-9a-z\s]/g,' ').replace(/\s+/g,' ').trim();}
function store(k,v){try{if(v===undefined){var r=localStorage.getItem(k);return r?JSON.parse(r):null;}localStorage.setItem(k,JSON.stringify(v));}catch(e){}return null;}
function sess(k,v){try{if(v===undefined){var r=sessionStorage.getItem(k);return r?JSON.parse(r):null;}sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}return null;}
function sameOrigin(u){try{var x=new URL(u,location.origin);return x.origin===location.origin?x.href:'';}catch(e){return '';}}
function bigThumb(u){if(!u)return '';u=String(u);if(/ytimg\.com/.test(u))return u.replace('/default.jpg','/hqdefault.jpg').replace('/mqdefault.jpg','/hqdefault.jpg');return u.replace(/([\/=])s72(-c)?(?=[\/?]|$)/,'$1w240-h320-c');}
function httpsOnly(u){return /^https:\/\//.test(u||'')?u:'';}

/* ---- feed index: one cached read of the blog's own Blogger JSON feed ---- */
var indexPromise=null;
function parseEntries(feed){
 return ((feed&&feed.entry)||[]).map(function(e){
  var a=(e.link||[]).filter(function(l){return l.rel==='alternate';})[0];
  var u=a&&sameOrigin(a.href);if(!u)return null;
  var th=e['media$thumbnail']&&e['media$thumbnail'].url||'';
  return {t:(e.title&&e.title.$t||'').trim(),u:u,i:httpsOnly(bigThumb(th)),l:(e.category||[]).map(function(c){return c.term;}).filter(Boolean).slice(0,8),d:e.published&&e.published.$t||''};
 }).filter(function(x){return x&&x.t;});
}
function getIndex(){
 if(indexPromise)return indexPromise;
 var c=sess('af35-idx');
 if(c&&c.ts&&Date.now()-c.ts<1800000&&c.list&&c.list.length){indexPromise=Promise.resolve(c.list);return indexPromise;}
 function page(start,acc,n){
  return fetch('/feeds/posts/summary?alt=json&max-results=150&start-index='+start).then(function(r){if(!r.ok)throw Error('feed');return r.json();}).then(function(j){
   var got=parseEntries(j.feed),raw=((j.feed&&j.feed.entry)||[]).length,total=parseInt(j.feed&&j.feed['openSearch$totalResults']&&j.feed['openSearch$totalResults'].$t,10)||0;
   acc=acc.concat(got);start+=raw;
   if(raw&&start<=total&&n<8)return page(start,acc,n+1);
   return acc;
  });
 }
 indexPromise=page(1,[],0).then(function(list){if(list.length)sess('af35-idx',{ts:Date.now(),list:list});return list;}).catch(function(){indexPromise=null;return [];});
 return indexPromise;
}
function serverSearch(q,max){
 return fetch('/feeds/posts/summary?alt=json&max-results='+(max||8)+'&q='+encodeURIComponent(q)).then(function(r){if(!r.ok)throw Error('feed');return r.json();}).then(function(j){return parseEntries(j.feed);}).catch(function(){return [];});
}
function uniq(list){var seen={};return list.filter(function(x){if(seen[x.u])return false;seen[x.u]=1;return true;});}

/* ---- card builder (cover, title, label, save button using the existing reading list) ---- */
function saveBtn(p){
 var b=el('button','af-reading-button-v22 af35-btn');b.type='button';
 var item={id:'article:'+p.u,type:'article',title:p.t,url:p.u};if(p.i&&/^https:/.test(p.i))item.cover=p.i;
 b.setAttribute('data-af-save-item',JSON.stringify(item));b.setAttribute('data-af-save-label','\u0627\u062d\u0641\u0638 \u0641\u064a \u0645\u0643\u062a\u0628\u062a\u064a');b.setAttribute('data-af-saved-label','\u0645\u062d\u0641\u0648\u0638 \u2713 \u0625\u0632\u0627\u0644\u0629');b.textContent='\u0627\u062d\u0641\u0638 \u0641\u064a \u0645\u0643\u062a\u0628\u062a\u064a';
 return b;
}
function card(p){
 var li=el('li','af35-card');
 var cv=el('a','cv');cv.href=p.u;cv.setAttribute('tabindex','-1');cv.setAttribute('aria-hidden','true');
 if(p.i){var img=el('img');img.src=p.i;img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',function(){cv.textContent='';cv.appendChild(el('span','ph','\ud83d\udcd6'));});cv.appendChild(img);}else cv.appendChild(el('span','ph','\ud83d\udcd6'));
 var bd=el('div','bd');var t=el('a','t',p.t);t.href=p.u;bd.appendChild(t);
 if(p.l&&p.l[0]&&p.l[0].length<30)bd.appendChild(el('span','lb',p.l[0]));
 bd.appendChild(saveBtn(p));li.appendChild(cv);li.appendChild(bd);return li;
}
function renderGrid(list){var ul=el('ul','af35-grid');list.forEach(function(p){ul.appendChild(card(p));});return ul;}
function refreshSaves(){try{if(W.afReadingList&&W.afReadingList.refreshButtons)W.afReadingList.refreshButtons();}catch(e){}}

/* ================= 1. Smart search ================= */
function localSearch(list,q){
 var toks=norm(q).split(' ').filter(Boolean);if(!toks.length)return [];
 function score(p,all){
  var ht=norm(p.t),hl=norm(p.l.join(' ')),s=0,hit=0;
  toks.forEach(function(t){var m=0;if(ht.split(' ').some(function(w){return w.indexOf(t)===0;}))m=5;else if(ht.indexOf(t)>-1)m=3;else if(hl.indexOf(t)>-1)m=2;if(m){hit++;s+=m;}});
  if(all&&hit<toks.length)return 0;return s;
 }
 var res=list.map(function(p){return {p:p,s:score(p,true)};}).filter(function(x){return x.s>0;});
 if(!res.length&&toks.length>1)res=list.map(function(p){return {p:p,s:score(p,false)};}).filter(function(x){return x.s>0;});
 res.sort(function(a,b){return b.s-a.s||(b.p.d>a.p.d?1:-1);});
 return res.map(function(x){return x.p;});
}
function attachSearch(input,float){
 if(!input||input.getAttribute('data-af35'))return;input.setAttribute('data-af35','1');
 var box=el('ul','af35-sug'+(float?' af35-sug-float':''));box.hidden=true;box.setAttribute('role','listbox');box.id='af35-sug-'+Math.random().toString(36).slice(2,7);
 var live=el('p','');live.setAttribute('aria-live','polite');live.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
 input.parentNode.insertBefore(box,input.nextSibling);input.parentNode.insertBefore(live,box);
 if(float&&getComputedStyle(input.parentNode).position==='static')input.parentNode.style.position='relative';
 input.setAttribute('aria-controls',box.id);input.setAttribute('autocomplete','off');
 var timer=0,active=-1,seq=0;
 function setActive(n){var as=$$('a',box).filter(function(a){return !a.parentNode.classList.contains('all')||true;});as.forEach(function(a,i){a.classList.toggle('on',i===n);});active=n;if(as[n])as[n].scrollIntoView({block:'nearest'});}
 function show(list,q){
  box.textContent='';active=-1;
  if(!list.length){var li=el('li','');var m=el('p','af35-msg','\u0645\u0641\u064a\u0634 \u0646\u062a\u064a\u062c\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0640 \u00ab'+q+'\u00bb\u060c \u062c\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u062a\u0627\u0646\u064a\u0629 \u0623\u0648 \u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u062a\u0628.');li.appendChild(m);box.appendChild(li);}
  list.slice(0,6).forEach(function(p){
   var li=el('li','');li.setAttribute('role','option');var a=el('a','');a.href=p.u;
   var th=el('span','th');if(p.i){var im=el('img');im.src=p.i;im.alt='';im.loading='lazy';im.addEventListener('error',function(){th.textContent='\ud83d\udcd6';});th.appendChild(im);}else th.textContent='\ud83d\udcd6';
   var tx=el('span','tx');tx.appendChild(el('strong','',p.t));if(p.l[0]&&p.l[0].length<30)tx.appendChild(el('small','',p.l[0]));
   a.appendChild(th);a.appendChild(tx);li.appendChild(a);box.appendChild(li);
  });
  if(list.length){var all=el('li','all');var aa=el('a','','\u0639\u0631\u0636 \u0643\u0644 \u0627\u0644\u0646\u062a\u0627\u0626\u062c \u2190');aa.href='/search?q='+encodeURIComponent(q)+'&max-results=16';all.appendChild(aa);box.appendChild(all);}
  box.hidden=false;live.textContent=list.length?('\u0641\u064a '+Math.min(list.length,6)+' \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a'):'\u0645\u0641\u064a\u0634 \u0646\u062a\u0627\u0626\u062c';
 }
 function run(){
  var q=input.value.trim();if(norm(q).length<2){box.hidden=true;box.textContent='';return;}
  var my=++seq;
  getIndex().then(function(list){
   if(my!==seq)return;var res=localSearch(list,q);show(res,q);
   if(res.length<4){serverSearch(q,6).then(function(extra){if(my!==seq)return;var merged=uniq(res.concat(extra));if(merged.length>res.length)show(merged,q);});}
  });
 }
 input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(run,160);});
 input.addEventListener('focus',function(){getIndex();if(input.value.trim().length>1&&box.children.length)box.hidden=false;});
 input.addEventListener('keydown',function(e){
  var as=$$('a',box);if(box.hidden||!as.length)return;
  if(e.key==='ArrowDown'){e.preventDefault();setActive((active+1)%as.length);}
  else if(e.key==='ArrowUp'){e.preventDefault();setActive((active-1+as.length)%as.length);}
  else if(e.key==='Enter'&&active>-1){e.preventDefault();as[active].click();location.href=as[active].href;}
  else if(e.key==='Escape'){if(!box.hidden){box.hidden=true;e.stopPropagation();}}
 });
 d.addEventListener('click',function(e){if(!box.contains(e.target)&&e.target!==input)box.hidden=true;});
}
function initSearch(){
 attachSearch($('#asmaa-search-keyword'),false);
 var inline=$('.writer-search input[name="q"]');
 if(inline&&inline.offsetParent!==null)attachSearch(inline,true);
}

/* ================= 2. Books by mood ================= */
var MOODS=[
 {id:'sad',e:'\ud83d\ude22',n:'\u062d\u0632\u064a\u0646 \u0648\u0645\u0624\u062b\u0631',s:'\u062d\u0643\u0627\u064a\u0627\u062a \u062a\u0644\u0645\u0633 \u0627\u0644\u0642\u0644\u0628',kw:['\u062d\u0632\u0646','\u0641\u0642\u062f','\u0648\u062c\u0639','\u0623\u0644\u0645','\u062f\u0645\u0648\u0639','\u0645\u0624\u062b\u0631','\u0631\u062d\u064a\u0644','\u063a\u0631\u0628\u0629','\u0648\u062f\u0627\u0639','\u062d\u0646\u064a\u0646'],lab:['\u0642\u0635\u0635 \u0627\u062c\u062a\u0645\u0627\u0639\u064a\u0629','\u0631\u0648\u0627\u064a\u0627\u062a \u0641\u0643\u0631\u064a\u0629']},
 {id:'up',e:'\ud83c\udf1e',n:'\u0645\u0644\u0647\u0645 \u0648\u0645\u062a\u0641\u0627\u0626\u0644',s:'\u0623\u0645\u0644 \u0648\u0625\u0644\u0647\u0627\u0645',kw:['\u0623\u0645\u0644','\u0625\u0644\u0647\u0627\u0645','\u0645\u0644\u0647\u0645','\u062a\u062d\u0641\u064a\u0632','\u062a\u0641\u0627\u0624\u0644','\u0646\u062c\u0627\u062d','\u0623\u062d\u0644\u0627\u0645','\u062a\u0637\u0648\u064a\u0631','\u0625\u0646\u062c\u0627\u0632'],lab:['\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0648\u0627\u0644\u0643\u062a\u0628','\u0641\u0646 \u0627\u0644\u0643\u062a\u0627\u0628\u0629']},
 {id:'sus',e:'\ud83d\udd75\ufe0f',n:'\u062a\u0634\u0648\u064a\u0642 \u0648\u063a\u0645\u0648\u0636',s:'\u0644\u063a\u0632 \u062a\u062d\u0628 \u062a\u062d\u0644\u0647',kw:['\u063a\u0645\u0648\u0636','\u062a\u0634\u0648\u064a\u0642','\u0644\u063a\u0632','\u0623\u0633\u0631\u0627\u0631','\u0633\u0631','\u0627\u062e\u062a\u0641\u0627\u0621','\u0645\u062d\u0642\u0642'],lab:['\u0631\u0648\u0627\u064a\u0627\u062a \u063a\u0645\u0648\u0636','\u0642\u0635\u0635 \u063a\u0645\u0648\u0636']},
 {id:'hor',e:'\ud83d\udc7b',n:'\u0631\u0639\u0628 \u0648\u0625\u062b\u0627\u0631\u0629',s:'\u0644\u064a\u0644\u0629 \u0645\u0634 \u0647\u062a\u0646\u0627\u0645 \u0641\u064a\u0647\u0627',kw:['\u0631\u0639\u0628','\u062e\u0648\u0641','\u0643\u0627\u0628\u0648\u0633','\u0645\u0631\u0639\u0628','\u062c\u0646','\u0623\u0634\u0628\u0627\u062d'],lab:['\u0623\u062f\u0628 \u0627\u0644\u0631\u0639\u0628','\u0631\u0648\u0627\u064a\u0627\u062a \u0631\u0639\u0628','\u0642\u0635\u0635 \u0631\u0639\u0628','\u0631\u0639\u0628 \u0646\u0641\u0633\u064a']},
 {id:'cri',e:'\ud83d\udd0e',n:'\u062c\u0631\u064a\u0645\u0629 \u0648\u0623\u0644\u063a\u0627\u0632',s:'\u062a\u062d\u0642\u064a\u0642 \u0648\u0645\u0637\u0627\u0631\u062f\u0627\u062a',kw:['\u062c\u0631\u064a\u0645\u0629','\u062c\u0646\u0627\u064a\u0627\u062a','\u0628\u0648\u0644\u064a\u0633\u064a','\u0642\u0627\u062a\u0644','\u062a\u062d\u0642\u064a\u0642'],lab:['\u0631\u0648\u0627\u064a\u0627\u062a \u062c\u0631\u064a\u0645\u0629','\u0631\u0648\u0627\u064a\u0627\u062a \u0627\u0644\u062c\u0631\u064a\u0645\u0629','\u0623\u062f\u0628 \u0627\u0644\u062c\u0631\u064a\u0645\u0629','\u0642\u0635\u0635 \u0627\u0644\u062c\u0631\u064a\u0645\u0629']},
 {id:'his',e:'\ud83c\udff0',n:'\u062a\u0627\u0631\u064a\u062e \u0648\u0632\u0645\u0646 \u0642\u062f\u064a\u0645',s:'\u0631\u062d\u0644\u0629 \u0644\u0644\u0645\u0627\u0636\u064a',kw:['\u062a\u0627\u0631\u064a\u062e','\u062a\u0627\u0631\u064a\u062e\u064a\u0629','\u0645\u0627\u0636\u064a','\u0623\u0646\u062f\u0644\u0633','\u0645\u0645\u0627\u0644\u064a\u0643','\u062d\u0636\u0627\u0631\u0629','\u0627\u0644\u0645\u0633\u062a\u0646\u0635\u0631\u064a\u0629'],lab:['\u0631\u0648\u0627\u064a\u0627\u062a \u062a\u0627\u0631\u064a\u062e\u064a\u0629']},
 {id:'fan',e:'\ud83d\udc09',n:'\u062e\u064a\u0627\u0644 \u0648\u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627',s:'\u0639\u0648\u0627\u0644\u0645 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f\u0629',kw:['\u062e\u064a\u0627\u0644','\u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627','\u0633\u062d\u0631','\u062f\u064a\u0633\u062a\u0648\u0628\u064a\u0627','\u064a\u0648\u062a\u0648\u0628\u064a\u0627','\u0645\u0627 \u0648\u0631\u0627\u0621 \u0627\u0644\u0637\u0628\u064a\u0639\u0629'],lab:['\u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627','\u0631\u0648\u0627\u064a\u0627\u062a \u0641\u0627\u0646\u062a\u0627\u0632\u064a\u0627','\u0642\u0635\u0635 \u062e\u064a\u0627\u0644 \u0639\u0644\u0645\u064a']},
 {id:'phi',e:'\ud83d\udcad',n:'\u0641\u0643\u0631 \u0648\u0641\u0644\u0633\u0641\u0629',s:'\u0623\u0633\u0626\u0644\u0629 \u0643\u0628\u064a\u0631\u0629',kw:['\u0641\u0644\u0633\u0641\u0629','\u0641\u0643\u0631','\u0641\u0643\u0631\u064a\u0629','\u0648\u062c\u0648\u062f','\u0646\u0642\u062f','\u0642\u0636\u0627\u064a\u0627'],lab:['\u0641\u0643\u0631 \u0648\u0641\u0644\u0633\u0641\u0629','\u0641\u0644\u0633\u0641\u0629','\u0631\u0648\u0627\u064a\u0627\u062a \u0641\u0643\u0631\u064a\u0629','\u0645\u0642\u0627\u0644\u0627\u062a \u062b\u0642\u0627\u0641\u064a\u0629']},
 {id:'adv',e:'\ud83d\uddfa\ufe0f',n:'\u0645\u063a\u0627\u0645\u0631\u0629 \u0648\u0631\u062d\u0644\u0629',s:'\u0637\u0631\u064a\u0642 \u0645\u0634 \u0645\u0639\u0631\u0648\u0641',kw:['\u0645\u063a\u0627\u0645\u0631\u0629','\u0631\u062d\u0644\u0629','\u0633\u0641\u0631','\u0635\u062d\u0631\u0627\u0621','\u0628\u062d\u0631','\u0623\u0633\u0637\u0648\u0631\u0629'],lab:['\u0642\u0635\u0635 \u0645\u063a\u0627\u0645\u0631\u0627\u062a']},
 {id:'rom',e:'\ud83d\udc9b',n:'\u062d\u0628 \u0648\u0645\u0634\u0627\u0639\u0631',s:'\u0642\u0644\u0628 \u0648\u062d\u0643\u0627\u064a\u0627\u062a',kw:['\u062d\u0628','\u0639\u0634\u0642','\u0631\u0648\u0645\u0627\u0646\u0633\u064a','\u0639\u0644\u0627\u0642\u0629','\u0642\u0644\u0628','\u0632\u0648\u0627\u062c'],lab:['\u0631\u0648\u0627\u064a\u0627\u062a \u0631\u0648\u0645\u0627\u0646\u0633\u064a\u0629','\u0642\u0635\u0635 \u0627\u062c\u062a\u0645\u0627\u0639\u064a\u0629']},
 {id:'egy',e:'\ud83d\udcdc',n:'\u0623\u062f\u0628 \u0645\u0635\u0631\u064a \u0648\u0639\u0631\u0628\u064a',s:'\u0645\u0646 \u0628\u064a\u062a\u0646\u0627',kw:['\u0645\u0635\u0631\u064a\u0629','\u0645\u0635\u0631\u064a','\u0639\u0631\u0628\u064a\u0629','\u0639\u0631\u0628\u064a','\u0645\u062d\u0641\u0648\u0638'],lab:['\u0631\u0648\u0627\u064a\u0627\u062a \u0645\u0635\u0631\u064a\u0629','\u0631\u0648\u0627\u064a\u0627\u062a \u0639\u0631\u0628\u064a\u0629','\u0623\u062f\u0628 \u0639\u0631\u0628\u064a','\u0627\u0644\u0623\u062f\u0628 \u0627\u0644\u0645\u0635\u0631\u064a']}
,{id:'cul',e:'\ud83d\udcf0',n:'أخبار وثقافة',s:'جديد عالم الكتب',kw:['أخبار','ثقافي','معرض','جوائز','إصدارات','الذكاء الاصطناعي'],lab:['أخبار ثقافية','أخبار أدبية','إصدارات جديدة','رأي ثقافي']}
];
function moodMatch(list,m){
 var labs=m.lab.map(norm),kws=m.kw.map(norm);
 var scored=list.map(function(p){
  var ht=norm(p.t),hl=p.l.map(norm),s=0;
  hl.forEach(function(l){labs.forEach(function(x){if(l===x)s+=6;});kws.forEach(function(k){if(l.indexOf(k)>-1)s+=2;});});
  kws.forEach(function(k){if(k.length>2&&(' '+ht+' ').indexOf(' '+k)>-1)s+=3;});
  return {p:p,s:s};
 }).filter(function(x){return x.s>0;});
 scored.sort(function(a,b){return b.s-a.s||(b.p.d>a.p.d?1:-1);});
 return scored.map(function(x){return x.p;});
}
function showMood(m,out,btns){
 btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-mood')===m.id));});
 out.hidden=false;out.textContent='';out.appendChild(el('p','af35-msg','\u062c\u0627\u0631\u064a \u0627\u0644\u0628\u062d\u062b \u0639\u0646 \u0643\u062a\u0628 \u00ab'+m.n+'\u00bb\u2026'));
 var q=m.kw.slice(0,6).map(function(k){return k.indexOf(' ')>-1?'"'+k+'"':k;}).join(' OR ');
 Promise.all([getIndex(),serverSearch(q,10)]).then(function(r){
  var res=uniq(moodMatch(r[0],m).concat(r[1])).slice(0,12);
  out.textContent='';
  var h=el('h3','',m.e+' '+m.n);h.style.cssText='margin:0 0 12px;font-size:18px;line-height:1.8;color:inherit';out.appendChild(h);
  if(!res.length){out.appendChild(el('p','af35-msg','\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0643\u0641\u0627\u064a\u0629 \u0644\u0644\u0645\u0632\u0627\u062c \u062f\u0647. \u062c\u0631\u0651\u0628 \u0645\u0632\u0627\u062c \u062a\u0627\u0646\u064a \u0623\u0648 \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0628\u062d\u062b.'));return;}
  out.appendChild(renderGrid(res));refreshSaves();
  var more=el('p','');more.style.margin='14px 0 0';var a=el('a','af35-btn','\u0627\u0628\u062d\u062b \u0623\u0643\u062b\u0631 \u0639\u0646 \u00ab'+m.n+'\u00bb');a.href='/search?q='+encodeURIComponent(m.kw[0])+'&max-results=16';more.appendChild(a);out.appendChild(more);
 });
}

/* ===== finished books (post page button + next-book skip) ===== */
var CH_KEY='af35-challenge-v1';
function monthKey(dt){dt=dt||new Date();return dt.getFullYear()+'-'+('0'+(dt.getMonth()+1)).slice(-2);}
function chLoad(){var s=store(CH_KEY)||{};if(!s.months)s.months={};if(!s.goal)s.goal=4;return s;}
function chSave(s){store(CH_KEY,s);try{d.dispatchEvent(new CustomEvent('af35challenge'));}catch(e){}}
function chBooks(s,k){return s.months[k||monthKey()]||[];}
function chHas(s,u){return chBooks(s).some(function(b){return b.u===u;});}
function chToggle(u,t){var s=chLoad(),k=monthKey();var arr=s.months[k]||[];var i=-1;arr.forEach(function(b,n){if(u&&b.u===u)i=n;});if(i>-1)arr.splice(i,1);else arr.push({u:u||'',t:String(t||'').slice(0,160),ts:Date.now()});s.months[k]=arr;chSave(s);}

/* ================= 4. Subscribe (only what Blogger can really do) ================= */
function buildSubscribe(){
 var wrap=el('section','af35-panel');wrap.id='af35-sub';wrap.setAttribute('aria-labelledby','af35-sub-h');
 var h=el('h2','','\ud83d\udd14 \u062a\u0627\u0628\u0639 \u062c\u062f\u064a\u062f \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0627\u062a \u0648\u0627\u0644\u062d\u0644\u0642\u0627\u062a');h.id='af35-sub-h';wrap.appendChild(h);
 var opts=el('div','opts');
 function opt(ic,t,sm,href,ext){var a=el('a','opt');a.href=href;if(ext){a.target='_blank';a.rel='noopener noreferrer';}var i=el('span','ic',ic);var b=el('span','');b.appendChild(el('strong','',t));b.appendChild(el('small','',sm));a.appendChild(i);a.appendChild(b);opts.appendChild(a);return a;}
 opt('\u25b6\ufe0f','\u0627\u0634\u062a\u0631\u0643 \u0641\u064a \u0627\u0644\u0642\u0646\u0627\u0629 \u0639\u0644\u0649 \u064a\u0648\u062a\u064a\u0648\u0628','\u064a\u0648\u062a\u064a\u0648\u0628 \u064a\u0628\u0639\u062a\u0644\u0643 \u0625\u0634\u0639\u0627\u0631 \u0628\u0643\u0644 \u062d\u0644\u0642\u0629 \u062c\u062f\u064a\u062f\u0629',CFG.youtube,true);
 if(CFG.fbPage&&/^https:\/\/(www\.)?facebook\.com\//.test(CFG.fbPage))opt('\ud83d\udc4d','\u062a\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0641\u064a\u0633\u0628\u0648\u0643','\u0643\u0644 \u0645\u0631\u0627\u062c\u0639\u0629 \u062c\u062f\u064a\u062f\u0629 \u062a\u0648\u0635\u0644\u0643 \u0639\u0644\u0649 \u0635\u0641\u062d\u062a\u0646\u0627',CFG.fbPage,true);
 if(CFG.feedburnerId&&/^[A-Za-z0-9_-]{2,60}$/.test(CFG.feedburnerId))opt('\u2709\ufe0f','\u0627\u0634\u062a\u0631\u0627\u0643 \u0628\u0627\u0644\u0625\u064a\u0645\u064a\u0644','\u0646\u0635\u0644\u0643 \u0631\u0633\u0627\u0644\u0629 \u0628\u0643\u0644 \u0645\u0631\u0627\u062c\u0639\u0629 \u062c\u062f\u064a\u062f\u0629','https://feedburner.google.com/fb/a/mailverify?uri='+encodeURIComponent(CFG.feedburnerId)+'&loc=ar',true);
  var wa=opt('\ud83d\udcf2','\u0634\u0627\u0631\u0643 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u0639 \u0635\u062d\u0627\u0628\u0643','\u0627\u0628\u0639\u062a \u0627\u0644\u0631\u0627\u0628\u0637 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628','https://wa.me/?text='+encodeURIComponent(d.title+'\n'+location.origin+'/'),true);
 wrap.appendChild(opts);
 return wrap;
}

/* ================= Moods (merged into #asmaa-explore) + Home hub (subscribe + new since last visit) ================= */
function initMoods(){
 if(d.getElementById('af35-moods'))return;
 var ex=d.getElementById('asmaa-explore');if(!ex)return;
 var mp=el('section','');mp.id='af35-moods';mp.setAttribute('aria-label','كتب حسب مزاجك');
 var grid=el('div','af35-moods');grid.setAttribute('role','group');grid.setAttribute('aria-label','المزاج');var out=el('div','af35-results');out.hidden=true;out.setAttribute('aria-live','polite');var btns=[];
 MOODS.forEach(function(m){var b=el('button','af35-mood');b.type='button';b.setAttribute('data-mood',m.id);b.setAttribute('aria-pressed','false');b.appendChild(el('span','e',m.e));b.appendChild(el('strong','',m.n));b.appendChild(el('small','',m.s));b.addEventListener('click',function(){showMood(m,out,btns);});btns.push(b);grid.appendChild(b);});
 mp.appendChild(grid);mp.appendChild(out);
 var rand=d.getElementById('asmaa-random-post');ex.insertBefore(mp,rand||null);
 if(location.hash==='#moods'||location.hash==='#af35-moods')setTimeout(function(){mp.scrollIntoView({behavior:'smooth'});},300);
}
function initHub(){
 if(d.getElementById('af35-hub'))return;
 var p=location.pathname;if(p!=='/'&&p!=='/index.html')return;
 if(location.search&&/[?&](q|updated-max|m)=/.test(location.search))return;
 var hub=el('section','');hub.id='af35-hub';hub.setAttribute('aria-label','أدوات القارئ');
 var nw=el('div','af35-new');nw.hidden=true;hub.appendChild(nw);
 hub.appendChild(buildSubscribe());
 var anchor=$('#af-start-v22')||$('#af-shortcuts')||$('.af-shortcuts');
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(hub,anchor.nextSibling);
 else{var cw=$('#content-wrapper')||$('#main-wrapper');if(!cw||!cw.parentNode)return;cw.parentNode.insertBefore(hub,cw);}
 /* new since last visit (localStorage) */
 var last=store('af35-lastvisit');store('af35-lastvisit',Date.now());
 if(last&&Date.now()-last>3600000)getIndex().then(function(list){
  var fresh=list.filter(function(x){return x.d&&Date.parse(x.d)>last;});
  if(!fresh.length)return;nw.textContent='';nw.appendChild(el('span','','\ud83d\udd14 \u062c\u062f\u064a\u062f \u0645\u0646\u0630 \u0632\u064a\u0627\u0631\u062a\u0643 \u0627\u0644\u0623\u062e\u064a\u0631\u0629: '+fresh.length+' \u0645\u0648\u0636\u0648\u0639'));
  fresh.slice(0,3).forEach(function(x){var a=el('a','',x.t.length>46?x.t.slice(0,44)+'\u2026':x.t);a.href=x.u;nw.appendChild(a);});nw.hidden=false;
 });
}

/* ================= 7, 8. Post page: video player, related, next book, finished button ================= */
var STOP=norm('\u0645\u0631\u0627\u062c\u0639\u0629 \u0631\u0648\u0627\u064a\u0629 \u0643\u062a\u0627\u0628 \u0643\u064a\u0641 \u0644\u0645\u0627\u0630\u0627 \u0645\u0627\u0630\u0627 \u0639\u0646\u062f\u0645\u0627 \u062d\u0644\u0642\u0629 \u0645\u0646\u0627\u0642\u0634\u0629 \u0627\u0644\u062f\u0643\u062a\u0648\u0631\u0629 \u0623\u0633\u0645\u0627\u0621 \u0641\u0624\u0627\u062f \u0627\u0644\u062a\u064a \u0627\u0644\u0630\u064a \u0647\u0630\u0627 \u0647\u0630\u0647 \u0645\u0639\u0627 \u0628\u0639\u062f \u062d\u064a\u0646 \u0643\u0627\u062a\u0628 \u0627\u0644\u0643\u0627\u062a\u0628 \u0644\u0643\u0627\u062a\u0628\u0629 \u0627\u0644\u0643\u0627\u062a\u0628\u0629').split(' ');
function sigTokens(s){return norm(s).split(' ').filter(function(w){return w.length>=4&&STOP.indexOf(w)<0;});}
function ytId(raw){try{var u=new URL(raw,location.origin);if(u.hostname==='youtu.be')return u.pathname.slice(1).split('/')[0];if(!/(^|\.)youtube(-nocookie)?\.com$/.test(u.hostname))return '';var v=u.searchParams.get('v');if(v)return v;var m=u.pathname.match(/\/(?:embed|shorts)\/([\w-]{11})/);return m?m[1]:'';}catch(e){return '';}}
function channelVideos(){
 try{var s=d.getElementById('decode-podcast-early-stub');var m=s&&s.textContent.match(/var videos=(\[[\s\S]*?\]);/);if(m)return JSON.parse(m[1]);}catch(e){}return [];
}
function findVideo(article,title){
 var ex=d.querySelector('[data-af-video]');if(ex&&/^[\w-]{11}$/.test(ex.getAttribute('data-af-video')))return {id:ex.getAttribute('data-af-video'),t:'',how:'set'};
 var ids=$$('iframe[src],a[href]',article).map(function(n){return ytId(n.getAttribute('src')||n.getAttribute('href'));}).filter(function(x){return /^[\w-]{11}$/.test(x);});
 var vids=channelVideos();
 if(ids.length){var f=vids.filter(function(v){return v.id===ids[0];})[0];return {id:ids[0],t:f&&f.t||f&&f.title||'',how:'post'};}
 var prior=$('#af-article-actions-v22 a[href*="watch?v="]');if(prior){var pid=ytId(prior.href);if(pid){var f2=vids.filter(function(v){return v.id===pid;})[0];return {id:pid,t:f2&&f2.title||'',how:'post'};}}
 var tt=sigTokens(title),best=null,bs=0;
 vids.forEach(function(v){var vt=sigTokens(v.title),c=0;tt.forEach(function(w){if(vt.indexOf(w)>-1)c++;});if(c>bs){bs=c;best=v;}});
 if(best&&bs>=2)return {id:best.id,t:best.title,how:'match'};
 return null;
}
function buildVideo(v,article){
 var wrap=el('section','af35-video');wrap.setAttribute('aria-label','\u0627\u0644\u062d\u0644\u0642\u0629 \u0645\u0639 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629');
 var hd=el('div','hd');var b=el('b','','\ud83c\udfa5 \u0634\u0627\u0647\u062f \u0627\u0644\u062d\u0644\u0642\u0629 \u0648\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629');hd.appendChild(b);
 var a=el('a','af35-btn','\u0627\u0634\u062a\u0631\u0643 \u0641\u064a \u0627\u0644\u0642\u0646\u0627\u0629');a.href=CFG.youtube;a.target='_blank';a.rel='noopener noreferrer';hd.appendChild(a);wrap.appendChild(hd);
 var fr=el('div','fr');var btn=el('button','');btn.type='button';btn.setAttribute('aria-label','\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0641\u064a\u062f\u064a\u0648'+(v.t?': '+v.t:''));btn.style.backgroundImage='url(https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg)';btn.appendChild(el('i','','\u25b6'));
 btn.addEventListener('click',function(){var f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.id)+'?autoplay=1&rel=0';f.title=v.t||'\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u062d\u0644\u0642\u0629';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';fr.textContent='';fr.appendChild(f);f.focus();});
 fr.appendChild(btn);wrap.appendChild(fr);
 var ft=el('p','ft',v.t?v.t:'');if(v.how==='match'){ft.textContent=(v.t?v.t+' \u00b7 ':'')+'\u062d\u0644\u0642\u0629 \u0645\u0631\u062a\u0628\u0637\u0629 \u0628\u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629 \u062d\u0633\u0628 \u0627\u0644\u0639\u0646\u0648\u0627\u0646.';}
 if(ft.textContent)wrap.appendChild(ft);
 article.parentNode.insertBefore(wrap,article);
}
function buildOpinion(title,url){
 var p=el('section','af35-panel af35-op');p.setAttribute('aria-label','شاركنا رأيك');
 p.appendChild(el('h2','','شاركنا رأيك في هذه المراجعة'));
 p.appendChild(el('p','','كانت مفيدة؟ قيّمها بنجوم، واكتب لنا جملة في التعليقات.'));
 var key='af37-rate:'+url,cur=store(key)||0,stars=el('div','af35-stars'),btns=[],thx=el('p','thx');thx.hidden=true;
 stars.setAttribute('role','group');stars.setAttribute('aria-label','التقييم');
 function paint(n){btns.forEach(function(b,i){b.className=i<n?'on':'';b.setAttribute('aria-pressed',String(i+1===n));});}
 for(var i=1;i<=5;i++)(function(n){var b=el('button','','★');b.type='button';b.setAttribute('aria-label',n+' من 5');b.addEventListener('click',function(){cur=n;store(key,n);paint(n);thx.textContent='شكراً لتقييمك ('+n+'/5)';thx.hidden=false;});btns.push(b);stars.appendChild(b);})(i);
 paint(cur);p.appendChild(stars);
 var row=el('div','row');
 var c=el('a','af35-btn','اكتب رأيك في التعليقات');c.href='#comments';
 c.addEventListener('click',function(e){var t=d.getElementById('comments')||$('.cmm-tabs');if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});row.appendChild(c);
 var w=el('a','af35-btn','شاركها على واتساب');w.href='https://wa.me/?text='+encodeURIComponent(title+'\n'+url);w.target='_blank';w.rel='noopener noreferrer';row.appendChild(w);
 var f=el('a','af35-btn','شاركها على فيسبوك');f.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);f.target='_blank';f.rel='noopener noreferrer';row.appendChild(f);
 p.appendChild(row);p.appendChild(thx);if(cur){thx.textContent='تقييمك السابق: '+cur+'/5';thx.hidden=false;}
 return p;
}
function initPost(){
 if(!d.body.classList.contains('item')||d.getElementById('af35-post'))return;
 var article=$('.post-body.entry-content'),hEl=$('h1.post-title.entry-title,h1.post-title');if(!article||!hEl)return;
 var title=hEl.textContent.trim(),canon=(function(){var c=$('link[rel="canonical"]');try{var u=new URL(c&&c.href||location.href);u.search='';u.hash='';return u.origin===location.origin?u.href:location.origin+location.pathname;}catch(e){return location.origin+location.pathname;}})();
 var v=findVideo(article,title);if(v&&!$('.af35-video'))buildVideo(v,article);
 var labels=$$('.post-labels a[rel="tag"],a[rel="tag"]').map(function(a){return a.textContent.trim();}).filter(Boolean);
 var cimg=article.querySelector('img[src]');var me={t:title,u:canon,i:cimg&&/^https:/.test(cimg.src)?cimg.src:'',l:labels};
 var wrap=el('section','');wrap.id='af35-post';wrap.setAttribute('aria-label','\u0628\u0639\u062f \u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629');
 var acts=el('div','acts');var done=el('button','af35-btn af35-done','\u2713 \u062e\u0644\u0651\u0635\u062a \u0627\u0644\u0643\u062a\u0627\u0628');done.type='button';
 function syncDone(){var on=chHas(chLoad(),me.u);done.setAttribute('aria-pressed',String(on));done.textContent=on?'\u2713 \u0645\u062a\u0633\u062c\u0651\u0644':'\u2713 \u062e\u0644\u0651\u0635\u062a \u0627\u0644\u0643\u062a\u0627\u0628';}
 done.addEventListener('click',function(){chToggle(me.u,title);});d.addEventListener('af35challenge',syncDone);syncDone();
 acts.appendChild(done);var md=el('a','af35-btn','\u0627\u062e\u062a\u0627\u0631 \u0643\u062a\u0627\u0628 \u062d\u0633\u0628 \u0645\u0632\u0627\u062c\u0643');md.href='/#moods';acts.appendChild(md);wrap.appendChild(acts);try{wrap.appendChild(buildOpinion(title,canon));}catch(e){}
 var rel=el('section','af35-panel af35-rel79');var rh=el('h2','','\ud83d\udcda \u0643\u062a\u0628 \u0642\u062f \u062a\u0639\u062c\u0628\u0643');rh.style.marginBottom='14px';rel.appendChild(rh);var slot=el('div','');rel.appendChild(slot);slot.appendChild(el('p','af35-msg','\u062c\u0627\u0631\u064a \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u062a\u0631\u0634\u064a\u062d\u0627\u062a\u2026'));wrap.appendChild(rel);
 var anchor=$('#af-article-actions-v22')||article;anchor.parentNode.insertBefore(wrap,anchor.nextSibling);
 var myToks=sigTokens(title);
 getIndex().then(function(list){
  var labsN=labels.map(norm);
  var cands=list.filter(function(p){return p.u!==canon;}).map(function(p){var s=0;p.l.forEach(function(l){if(labsN.indexOf(norm(l))>-1)s+=4;});var pt=sigTokens(p.t);myToks.forEach(function(w){if(pt.indexOf(w)>-1)s+=2;});return {p:p,s:s};});
  var good=cands.filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s||(b.p.d>a.p.d?1:-1);});
  var picks=good.map(function(x){return x.p;}).slice(0,2);
  if(picks.length<2){var have={};picks.forEach(function(p){have[p.u]=1;});cands.map(function(x){return x.p;}).sort(function(a,b){return b.d>a.d?1:-1;}).forEach(function(p){if(picks.length<2&&!have[p.u]){picks.push(p);have[p.u]=1;}});}
  slot.textContent='';if(!picks.length){rel.hidden=true;return;}
  slot.appendChild(renderGrid(picks));refreshSaves();
  var finished=chBooks(chLoad()).map(function(b){return b.u;});
  var next=picks.filter(function(p){return finished.indexOf(p.u)<0;})[0]||picks[0];
  var nx=el('div','nx');var sp=el('span','');sp.appendChild(el('b','','\u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062c\u0627\u064a'));sp.appendChild(el('span','',next.t));nx.appendChild(sp);
  var na=el('a','af35-btn','\u0627\u0642\u0631\u0623 \u0627\u0644\u0643\u062a\u0627\u0628 \u0627\u0644\u062c\u0627\u064a \u2190');na.href=next.u;nx.appendChild(na);wrap.appendChild(nx);
 });
}

function init(){
 try{initSearch();}catch(e){}
 try{initHub();}catch(e){}
 try{initMoods();}catch(e){}
 try{initPost();}catch(e){}
 refreshSaves();
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
/* the page scripts above sometimes build their nodes late: retry once */
addEventListener('load',function(){setTimeout(function(){try{initSearch();initHub();initMoods();initPost();refreshSaves();}catch(e){}},1500);});
})();

/* af block 60 */
(function () {
  "use strict";
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function dec(s) {
    return String(s == null ? "" : s)
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(parseInt(d, 10)); })
      .replace(/&#x([0-9a-fA-F]+);/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }

  var el = document.getElementById("qData"), cfg = null;
  try {
    var raw = (el && el.textContent) || "";
    cfg = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
  } catch (e) { cfg = null; }

  var Q = (cfg && cfg.quotes) || [];
  if (!Q.length) return;

  var PERIOD = (Number(cfg.period_hours) || 4) * 3600000;
  var OFFSET = (Number(cfg.offset_hours) || 0) * 3600000;
  function slotAt(ts) { return Math.floor((ts + OFFSET) / PERIOD); }
  function idxAt(ts) { var s = slotAt(ts); return ((s % Q.length) + Q.length) % Q.length; }
  function nextAt(ts) { return (slotAt(ts) + 1) * PERIOD - OFFSET; }

  var bodyEl = document.getElementById("afq-body");
  var citeEl = document.getElementById("afq-cite");
  var timerEl = document.getElementById("af-quote-timer");
  var copyBtn = document.getElementById("afq-copy-btn");
  var toast = document.getElementById("afq-toast");
  var lastIdx = -1;

  var archive = document.getElementById("quoteArchive");
  if (!archive && /\/p\/blog-page_06\.html/.test(location.pathname)) {
    var host = document.querySelector(".post-body") || document.querySelector("#main-wrapper") || document.querySelector("#content-wrapper");
    if (host) {
      archive = document.createElement("div");
      archive.id = "quoteArchive";
      host.insertBefore(archive, host.firstChild);
    }
  }
  if (archive && !archive.getAttribute("data-ready")) {
    var html = '<div class="af-q-arc">';
    for (var i = 0; i < Q.length; i++) {
      html += '<div class="af-q-item" data-i="' + i + '">' +
        '<span class="af-q-badge" hidden>\u0627\u0644\u0627\u0642\u062a\u0628\u0627\u0633 \u0627\u0644\u062d\u0627\u0644\u064a</span>' +
        '<div class="af-q-text">' + esc(dec(Q[i].t)) + '</div>' +
        '<div class="af-q-meta">\u2014 ' + esc(dec(Q[i].a)) + (Q[i].s ? ' <span class="af-q-src">(' + esc(dec(Q[i].s)) + ')</span>' : '') + '</div>' +
      '</div>';
    }
    archive.innerHTML = html + '</div>';
    archive.setAttribute("data-ready", "1");
  }

  function paint(now) {
    var i = idxAt(now);
    if (i !== lastIdx) {
      lastIdx = i;
      var q = Q[i] || {};
      if (bodyEl) bodyEl.textContent = "\u00ab" + dec(q.t) + "\u00bb";
      if (citeEl) citeEl.textContent = "\u2014 " + dec(q.a) + (q.s ? " (" + dec(q.s) + ")" : "");
      if (archive) {
        var items = archive.querySelectorAll(".af-q-item");
        for (var k = 0; k < items.length; k++) {
          var on = Number(items[k].getAttribute("data-i")) === i;
          items[k].className = "af-q-item" + (on ? " is-now" : "");
          var badge = items[k].querySelector(".af-q-badge");
          if (badge) badge.hidden = !on;
        }
      }
    }
    if (timerEl) {
      var sec = Math.floor(Math.max(0, nextAt(now) - now) / 1000);
      timerEl.textContent = "\u0628\u064a\u062a\u063a\u064a\u0631 \u0628\u0639\u062f " + pad(Math.floor(sec / 3600)) + ":" + pad(Math.floor(sec % 3600 / 60)) + ":" + pad(sec % 60);
    }
  }
  paint(Date.now());
  setInterval(function () { paint(Date.now()); }, 1000);

  if (copyBtn) {
    copyBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var q = Q[idxAt(Date.now())] || {};
      var text = "\u00ab" + dec(q.t) + "\u00bb \u2014 " + dec(q.a) + (q.s ? " (" + dec(q.s) + ")" : "");
      function done() { if (toast) { toast.classList.add("active"); setTimeout(function () { toast.classList.remove("active"); }, 2200); } }
      function manual() { if (toast) { toast.textContent = "\u0627\u0646\u0633\u062e \u0627\u0644\u0646\u0635 \u064a\u062f\u0648\u064a"; toast.classList.add("active"); setTimeout(function () { toast.classList.remove("active"); }, 3200); } }
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        if (ta.setSelectionRange) ta.setSelectionRange(0, text.length);
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (err) { ok = false; }
      if (ok) { done(); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(manual);
      } else { manual(); }
    });
  }

})();

/* af block 61 */
(function(){
 var END=new Date("2026-12-10T23:00:00+02:00");
 var box=document.getElementById("asmaa-cd"); if(!box||isNaN(END)||END<=new Date())return;
 var t=0,els={d:document.getElementById("cd-d"),h:document.getElementById("cd-h"),m:document.getElementById("cd-m"),s:document.getElementById("cd-s")};
 function set(e,v){if(e)e.firstChild.nodeValue=v;}
 function tick(){var r=END-new Date(); if(r<=0){box.style.display="none";clearInterval(t);return;}
  var s=Math.floor(r/1000);set(els.d,Math.floor(s/86400));set(els.h,Math.floor(s%86400/3600));set(els.m,Math.floor(s%3600/60));set(els.s,s%60);}
 var host=document.getElementById("header-wrapper")||document.querySelector("#outer-wrapper > :first-child");
 if(!host||!host.parentNode)return; host.parentNode.insertBefore(box,host.nextSibling); box.style.display="block"; tick(); t=setInterval(tick,1000);
})();

/* af block 62 */
(function(){var shown=false;function reveal(){if(shown)return;shown=true;var els=document.querySelectorAll('.decode-featured-showcase');for(var i=0;i<els.length;i++){els[i].classList.add('af-slider-ready');}}
function ok(){var s=document.querySelector('.decode-slider-container');return !!(s&&s.children.length>1);}
var tries=0;function tick(){if(ok()||tries>16){reveal();return;}tries++;setTimeout(tick,150);}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',tick);}else{tick();}
setTimeout(reveal,2500);})();