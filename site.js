'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const make = (tag, cls, text) => {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text) el.textContent=text;
    return el;
  };
  const link=(label,url,cls) => { const a=make('a',cls,label); a.href=url; a.target='_blank'; a.rel='noopener'; return a; };
  const dialog=$('#figure-dialog');
  let trigger;
  function openFigure(p,btn){
    trigger=btn; $('#figure-large').src='paper-'+p.id+'.webp'; $('#figure-large').alt=p.short+' paper illustration';
    $('#figure-caption').textContent=p.title;
    dialog.showModal();
  }
  $('#close-figure').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{if(trigger) trigger.focus({preventScroll:true});});
  const byId=new Map();
  for(const p of papers){
    const article=make('article','paper'); article.id='paper-'+p.id;
    const thumb=make('button','thumb');thumb.type='button';thumb.setAttribute('aria-label','Enlarge '+p.short+' figure');
    const img=make('img');img.src='paper-'+p.id+'-thumb.webp';img.loading='lazy';img.alt='';thumb.append(img,make('span','magnify','⤢'));
    thumb.onclick=()=>openFigure(p,thumb);
    const words=make('div','paper-body'), meta=make('div','pub-meta');
    meta.append(make('span','venue',p.venue+' '+p.year+(p.month?'.'+p.month:'')));
    const title=make('h3');title.append(link(p.title,p.paper));
    const authors=make('p','authors');p.authors.forEach((n,k)=>authors.append(k?', ':'',n==='Ziqi Ye'?make('strong','',n):n));
    const links=make('div','resources');
    links.append(link('Paper ↗',p.paper));
    if(p.code)links.append(link('Code ↗',p.code));
    if(p.project)links.append(link('Project ↗',p.project));
    if(p.huggingface)links.append(link('Hugging Face ↗',p.huggingface));
    if(p.dataset)links.append(link('Dataset ↗',p.dataset));
    if(p.scholar)links.append(link('Scholar ↗','https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=GA0gV5cAAAAJ&citation_for_view=GA0gV5cAAAAJ:'+p.scholar));
    words.append(meta,title,authors,links);article.append(thumb,words);$('#papers').append(article);byId.set(p.id,article);
  }
  for(const item of [...newsItems].sort((a,b)=>b.month.localeCompare(a.month))){
    const li=make('li'), date=make('time','news-date',item.month.replace('-','.'));
    date.dateTime=item.month;
    const sentence=make('span');
    if(item.paperId){
      const paper=papers.find(p=>p.id===item.paperId);
      const jump=make('a','',paper.short);
      jump.href='#paper-'+paper.id;
      jump.addEventListener('click',()=>{if(byId.get(paper.id).hidden)select('All');});
      sentence.append(jump);
    }else{
      sentence.append(link(item.name,item.url));
    }
    sentence.append(' '+item.text);li.append(date,sentence);$('#news-list').append(li);
  }
  const years=['All',...[...new Set(papers.map(p=>String(p.year)))].sort((a,b)=>b-a)];
  for(const year of years){const b=make('button','filter',year);b.type='button';b.onclick=()=>select(year);$('#filters').append(b);}
  function select(year){
    for(const p of papers)byId.get(p.id).hidden=year!=='All'&&String(p.year)!==year;
    for(const b of $('#filters').children)b.setAttribute('aria-pressed',String(b.textContent===year));
  }
  select('All');
  const sections=[...document.querySelectorAll('main section[id]')];
  const nav=[...document.querySelectorAll('.mast nav a')];
  function mark(){let idx=0;for(let i=1;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=innerHeight*.34)idx=i;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)idx=sections.length-1;
    nav.forEach((a,i)=>{if(i===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
  let frame=0;const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{mark();frame=0;});};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);mark();
})();
