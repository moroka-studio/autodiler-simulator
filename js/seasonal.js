(()=>{
  const KEY="moroka_autodiler_seasonal_v1";
  const defaults={groundSnow:true,fallingSnow:true,garlands:true,tree:true,winterLight:true};
  let settings={...defaults};
  try{const saved=JSON.parse(localStorage.getItem(KEY)||"{}");settings={...defaults,...saved}}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(settings))}catch(e){}};
  const labels={groundSnow:"Снег на территории",fallingSnow:"Падающие снежинки",garlands:"Гирлянды и огни",tree:"Ёлка и декор",winterLight:"Зимнее освещение"};
  const root=document.querySelector("main");
  const grid=document.querySelector(".app-grid");
  if(!root||!grid)return;
  const screen=document.createElement("section");
  screen.id="settings";screen.className="screen";
  screen.innerHTML='<div class="page-title"><span class="eyebrow">НАСТРОЙКИ</span><h1>Оформление</h1><p>Новогодние эффекты можно включать и выключать независимо друг от друга.</p></div><div class="panel seasonal-settings"><div class="seasonal-settings-head"><b>Новогоднее обновление</b><span>Все эффекты локальные и не требуют загрузки из сети.</span></div><div id="seasonal-controls"></div><div class="wallpaper-picker"><b>Обои интерфейса</b><p>4 новогодних и 10 обычных вариантов.</p><div id="wallpaper-options" class="wallpaper-options"></div></div><button type="button" class="secondary-btn" id="seasonal-reset">Сбросить настройки оформления</button></div>';
  root.append(screen);
  const appButton=document.createElement("button");
  appButton.className="app-icon";appButton.dataset.screen="settings";
  appButton.innerHTML='<i class="app-symbol settings-symbol">⚙</i><b>Настройки</b>';
  grid.append(appButton);
  const nav=document.querySelector(".bottom-nav");
  if(nav){const b=document.createElement("button");b.className="nav-item";b.dataset.screen="settings";b.innerHTML="<span>⚙</span><small>Настройки</small>";nav.append(b)}
  const controls=screen.querySelector("#seasonal-controls");
  Object.keys(labels).forEach(key=>{
    const label=document.createElement("label");label.className="seasonal-toggle";
    const input=document.createElement("input");input.type="checkbox";input.checked=!!settings[key];input.dataset.effect=key;
    const copy=document.createElement("span");copy.innerHTML="<b>"+labels[key]+"</b><small>"+(key==="fallingSnow"?"Анимированные снежинки поверх экрана":key==="groundSnow"?"Снежный слой у нижнего края экрана":key==="garlands"?"Светящиеся праздничные лампочки":key==="tree"?"Декоративная ёлка в углу экрана":"Холодный зимний оттенок интерфейса")+"</small>";
    label.append(input,copy);controls.append(label);
    input.addEventListener("change",()=>{settings[key]=input.checked;save();apply()});
  });
  screen.querySelector("#seasonal-reset").addEventListener("click",()=>{settings={...defaults};save();controls.querySelectorAll("input").forEach(i=>i.checked=!!settings[i.dataset.effect]);apply()});
  const wallpaperList=[["winter-tree","Новый год · Ёлка"],["winter-snow","Новый год · Снег"],["winter-night","Новый год · Ночь"],["winter-lights","Новый год · Огни"],["plain-01","Графит"],["plain-02","Фиолетовый"],["plain-03","Синий"],["plain-04","Изумруд"],["plain-05","Бордовый"],["plain-06","Стальной"],["plain-07","Песочный"],["plain-08","Ночной город"],["plain-09","Космос"],["plain-10","Минимализм"]];
  const wallpaperRoot=screen.querySelector("#wallpaper-options");
  let wallpaper=localStorage.getItem("moroka_autodiler_wallpaper")||"plain-01";
  function setWallpaper(id){wallpaper=id;document.body.dataset.wallpaper=id;try{localStorage.setItem("moroka_autodiler_wallpaper",id)}catch(e){}wallpaperRoot.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.wallpaper===id))}
  wallpaperList.forEach(([id,label])=>{const b=document.createElement("button");b.type="button";b.className="wallpaper-choice";b.dataset.wallpaper=id;b.innerHTML='<i class="wallpaper-swatch '+id+'"></i><span>'+label+'</span>';b.addEventListener("click",()=>setWallpaper(id));wallpaperRoot.append(b)});
  setWallpaper(wallpaper);
  function apply(){
    document.body.classList.toggle("seasonal-ground",!!settings.groundSnow);
    document.body.classList.toggle("seasonal-garlands",!!settings.garlands);
    document.body.classList.toggle("seasonal-winter-light",!!settings.winterLight);
    const oldTree=document.getElementById("seasonal-tree");
    if(settings.tree&&!oldTree){const tree=document.createElement("div");tree.id="seasonal-tree";tree.className="seasonal-tree";tree.setAttribute("aria-hidden","true");tree.innerHTML="<span>★</span><i>✦</i>";document.body.append(tree)}
    if(!settings.tree&&oldTree)oldTree.remove();
    const oldSnow=document.getElementById("seasonal-snow");
    if(settings.fallingSnow&&!oldSnow){const layer=document.createElement("div");layer.id="seasonal-snow";layer.className="seasonal-snow";layer.setAttribute("aria-hidden","true");for(let i=0;i<22;i++){const flake=document.createElement("i");flake.style.left=(i*47%100)+"%";flake.style.animationDelay=(-(i%11)*1.7)+"s";flake.style.animationDuration=(9+(i%7)*1.6)+"s";flake.style.opacity=String(.35+(i%5)*.12);flake.style.width=flake.style.height=(3+i%3)+"px";layer.append(flake)}document.body.append(layer)}
    if(!settings.fallingSnow&&oldSnow)oldSnow.remove();
  }
  apply();
})();