window.Cars = {
  uid(){return "car_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,7)},
  random(min,max){return Math.floor(Math.random()*(max-min+1))+min},
  generate(){
    const family=GameData.CATALOG[this.random(0,GameData.CATALOG.length-1)];
    const generation=family.generations[this.random(0,family.generations.length-1)];
    const year=this.random(generation.from,generation.to);
    const trim=generation.trims[this.random(0,generation.trims.length-1)];
    const realMileage=this.random(45000,Math.min(520000,Math.max(65000,(2026-year)*12500+45000)));
    const parts={}; GameData.PARTS.forEach(([,key])=>parts[key]=this.random(35,100));
    const base=Economy.basePriceFor({brand:family.brand,model:family.model,generation:generation.code,year,trim});
    const car={
      id:this.uid(),brand:family.brand,model:family.model,generation:generation.code,
      body:generation.body,trim,year,basePrice:base,realMileage,odometer:realMileage,
      parts,trimFactor:[.88,1,1.06,1.14][this.random(0,3)],
      hiddenFault:this.random(1,100)<=24,owned:false,
      owners:this.random(1,5),documents:this.random(1,100)>7,accidentHistory:this.random(1,100)<=22,serviceHistory:this.random(1,100)<=58,rare:this.random(1,100)<=4,
      tuning:{bodyKit:false,wheels:"stock",paint:"#777783",lowered:false,spoiler:false}
    };
    car.price=Economy.estimate(car); return car;
  },
  generateMarket(count=8){return Array.from({length:count},()=>{const car=this.generate();const kinds=["private","private","urgent","dealer"];car.saleType=kinds[this.random(0,kinds.length-1)];if(car.saleType==="urgent")car.price=Math.max(GameData.MIN_CAR_PRICE,Math.round(car.price*.84));if(car.saleType==="dealer")car.price=Math.round(car.price*1.08);return car})},
  overall(car){return Economy.averageCondition(car.parts)},
  partRows(car){return GameData.PARTS.map(([label,key])=>({label,value:car.parts[key]}))},
  photo(car){
    const model=(car.model||"").toLowerCase();
    const gen=(car.generation||"").toUpperCase();
    if(model==="chaser" && gen==="X100") return "https://commons.wikimedia.org/wiki/Special:FilePath/1999_Toyota_Chaser_jzx100.jpg?width=1000";
    if(model==="chaser" && gen==="X90") return "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_chaser_jzx90_2.5avanteg_2_f.jpg?width=1000";
    if(model==="mark ii" && gen==="X100") return "https://commons.wikimedia.org/wiki/Special:FilePath/JZX100_Toyota_Mark_II.jpg?width=1000";
    return "";
  },
  photoCredit(car){
    const model=(car.model||"").toLowerCase(),gen=(car.generation||"").toUpperCase();
    if(model==="chaser"&&gen==="X100") return '<a href="https://commons.wikimedia.org/wiki/File:1999_Toyota_Chaser_jzx100.jpg" target="_blank" rel="noopener">Фото: FactSeekerkk · CC BY 4.0</a>';
    if(model==="chaser"&&gen==="X90") return '<a href="https://commons.wikimedia.org/wiki/File:Toyota_chaser_jzx90_2.5avanteg_2_f.jpg" target="_blank" rel="noopener">Фото: Toyotacoronaexsaloon · CC BY-SA 4.0</a>';
    if(model==="mark ii"&&gen==="X100") return '<a href="https://commons.wikimedia.org/wiki/File:JZX100_Toyota_Mark_II.jpg" target="_blank" rel="noopener">Фото: n-hid · общественное достояние</a>';
    return '';
  },
  visual(car){
    const t=car.tuning||{};
    const photo=this.photo(car);
    const paint=t.paint||"#777783";
    const wheel=t.wheels==="sport"?8: t.wheels==="premium"?9:7;
    const y=t.lowered?68:64;
    const skirt=t.bodyKit?'<path d="M38 64 L163 64 L157 70 L44 70 Z" fill="#24232c" stroke="#aaa" stroke-width="1"/>':"";
    const spoiler=t.spoiler?'<path d="M145 34 L170 31 L174 34 L148 38 Z" fill="#24232c" stroke="#aaa" stroke-width="1"/><path d="M151 36 L151 43" stroke="#aaa" stroke-width="2"/>':"";
    const kit=t.bodyKit?'<path d="M20 57 L35 54 L39 61 L22 64 Z M164 57 L184 58 L186 65 L163 65 Z" fill="'+paint+'" stroke="#d6d3dc" stroke-width="1"/>':"";
    const glass='<path d="M57 40 L72 23 Q77 19 88 19 L122 21 Q130 22 137 31 L148 42 Z" fill="#202b3a" stroke="#b9b7c2" stroke-width="1.5"/>';
    const preview='<svg viewBox="0 0 210 90" role="img" aria-label="2D-предпросмотр тюнинга '+car.brand+' '+car.model+'"><ellipse cx="105" cy="77" rx="83" ry="5" fill="#000" opacity=".28"/><path d="M18 58 L29 48 L51 43 L69 23 Q75 16 91 16 L126 19 Q139 21 149 39 L174 47 L188 57 L188 66 L18 66 Z" fill="'+paint+'" stroke="#d5d1dc" stroke-width="1.5"/>'+glass+'<path d="M96 21 L96 42 M128 24 L139 43" stroke="#a9a7b1" stroke-width="1.2"/><path d="M19 57 L31 57 M178 55 L188 56" stroke="#f3d9a0" stroke-width="3"/>'+kit+skirt+spoiler+'<circle cx="57" cy="'+y+'" r="'+(wheel+4)+'" fill="#14141a" stroke="#9c9aa4" stroke-width="2"/><circle cx="57" cy="'+y+'" r="'+wheel+'" fill="#777782" stroke="#d5d3dc" stroke-width="1.5"/><circle cx="57" cy="'+y+'" r="2" fill="#24232c"/><circle cx="153" cy="'+y+'" r="'+(wheel+4)+'" fill="#14141a" stroke="#9c9aa4" stroke-width="2"/><circle cx="153" cy="'+y+'" r="'+wheel+'" fill="#777782" stroke="#d5d3dc" stroke-width="1.5"/><circle cx="153" cy="'+y+'" r="2" fill="#24232c"/></svg>';
    if(photo) return '<div class="car-visual car-photo-wrap"><img class="car-real-photo" src="'+photo+'" alt="'+car.brand+' '+car.model+' '+car.generation+'" loading="lazy" onerror="this.parentElement.classList.add(\'photo-failed\');this.remove()"><div class="photo-caption">ФОТО МОДЕЛИ · '+car.generation+'</div><div class="tuning-state">'+(t.bodyKit?'ОБВЕС · ':'')+(t.spoiler?'СПОЙЛЕР · ':'')+(t.lowered?'ЗАНИЖЕНИЕ · ':'')+(t.wheels&&t.wheels!=="stock"?'ДИСКИ':'')+'</div><div class="photo-fallback">'+preview+'</div></div>';
    return '<div class="car-visual">'+preview+'<span>2D-ПРЕДПРОСМОТР</span></div>';
  }
};