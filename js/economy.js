window.Economy={
  money(n){return Math.round(n).toLocaleString("ru-RU")+" ₽"},
  clamp(n,min,max){return Math.max(min,Math.min(max,n))},
  averageCondition(parts){return Math.round(Object.values(parts).reduce((a,b)=>a+b,0)/Object.keys(parts).length)},
  generationPrices:{
    "Toyota|Chaser|X90":1900000,"Toyota|Chaser|X100":2600000,
    "Toyota|Mark II|X90":1500000,"Toyota|Mark II|X100":2100000,"Toyota|Mark II|X110":1700000,
    "BMW|3 Series|E21":650000,"BMW|3 Series|E30":1250000,"BMW|3 Series|E36":620000,"BMW|3 Series|E46":850000,"BMW|3 Series|E90/E92":1250000,"BMW|3 Series|F30/F31":2300000,"BMW|3 Series|G20/G21":3600000,
    "BMW|M3|E30":16000000,"BMW|M3|E36":5500000,"BMW|M3|E46":7500000,"BMW|M3|E90/E92":5700000,"BMW|M3|F80":8500000,"BMW|M3|G80":12500000,
    "BMW|5 Series|E34":850000,"BMW|5 Series|E39":1050000,"BMW|5 Series|E60/E61":1350000,"BMW|5 Series|F10/F11":2200000,"BMW|5 Series|G30/G31":3900000,"BMW|5 Series|G60/G61":5600000,
    "BMW|X5|E53":1050000,"BMW|X5|E70":1750000,"BMW|X5|F15":3200000,"BMW|X5|G05":6800000,
    "Ferrari|Testarossa|Tipo F110":17000000,"Ferrari|F40|F120":130000000,
    "Ferrari|360 Modena|F131":10000000,"Ferrari|F430|F131":14000000,"Ferrari|458 Italia|F142":26000000,"Ferrari|488|F142M":32000000,
    "Lamborghini|Countach|LP":65000000,"Lamborghini|Diablo|Diablo":35000000,"Lamborghini|Murcielago|L147":26000000,"Lamborghini|Gallardo|L140":11500000,"Lamborghini|Huracan|L539":26000000,
    "Porsche|911|G-Series":8500000,"Porsche|911|964":12000000,"Porsche|911|993":18000000,"Porsche|911|996":6500000,"Porsche|911|997":9000000,"Porsche|911|991":14000000,"Porsche|911|992":19000000,
    "Porsche|Cayenne|955":1300000,"Porsche|Cayenne|958":2800000,"Porsche|Cayenne|9Y0":8500000,
    "Porsche|Boxster|986":1700000,"Porsche|Boxster|987":2500000,"Porsche|Boxster|981":4200000,"Porsche|Boxster|718":6200000
  },
  modelAnchors:{
    "Toyota|Corolla":1900000,"Toyota|Camry":3200000,"Toyota|Supra":8500000,"Toyota|Crown":4200000,"Toyota|Land Cruiser":8500000,"Toyota|RAV4":3200000,"Toyota|Chaser":1900000,"Toyota|Mark II":1800000,
    "Nissan|Skyline":3200000,"Nissan|Silvia":2700000,"Nissan|180SX":1900000,"Nissan|Fairlady Z":5500000,"Nissan|Laurel":1400000,"Nissan|Patrol":6500000,"Nissan|Maxima":1900000,
    "Honda|Civic":1800000,"Honda|Accord":2300000,"Honda|Prelude":1600000,"Honda|Integra":2200000,"Honda|NSX":26000000,"Honda|CR-V":2900000,
    "Mazda|RX-7":10500000,"Mazda|MX-5":3200000,"Mazda|Mazda3":2100000,"Mazda|RX-8":1600000,
    "Mitsubishi|Lancer":1900000,"Mitsubishi|Galant":1300000,"Mitsubishi|Pajero":3200000,"Mitsubishi|3000GT":3500000,
    "Subaru|Impreza":2700000,"Subaru|Legacy":1800000,"Subaru|Forester":2600000,
    "Mercedes-Benz|E-Class":4100000,"Mercedes-Benz|S-Class":8500000,"Mercedes-Benz|C-Class":3200000,"Mercedes-Benz|190 (W201)":1100000,"Mercedes-Benz|G-Class":17000000,"Mercedes-Benz|SL":8500000,
    "Volkswagen|Golf":1800000,"Volkswagen|Passat":2100000,"Volkswagen|Polo":1400000,"Volkswagen|Beetle":1800000,
    "Audi|80":850000,"Audi|A4":2700000,"Audi|A6":3600000,"Audi|Quattro":8500000,"Audi|TT":3300000,
    "Ford|Mustang":6500000,"Ford|Focus":1700000,"Ford|Mondeo":1600000,"Ford|Escort":750000,"Ford|Fiesta":1200000,
    "Lexus|LS":6500000,"Lexus|IS":3200000,"Lexus|GS":3100000,"Lexus|RX":4500000,
    "Tesla|Model S":6500000,"Tesla|Model 3":4200000,"Tesla|Model Y":4800000,
    "Acura|NSX":22000000,"Acura|Integra":2100000
  },
  ageFactor(year){
    const age=Math.max(0,2026-(Number(year)||2026));
    if(age<=2)return 1;
    if(age<=5)return .78;
    if(age<=10)return .58;
    if(age<=15)return .43;
    if(age<=20)return .32;
    if(age<=25)return .25;
    if(age<=30)return .21;
    if(age<=40)return .17;
    return .14;
  },
  basePriceFor(car){
    const brand=car.brand||"",model=car.model||"",gen=car.generation||"",year=Number(car.year)||2005;
    const genKey=brand+"|"+model+"|"+gen,modelKey=brand+"|"+model;
    let base=this.generationPrices[genKey];
    if(!base) base=(this.modelAnchors[modelKey]||this.fallbackAnchor(brand,model))*this.ageFactor(year);
    const trim=String(car.trim||"").toLowerCase();
    if(/gt-r|gt ?r|type r|evolution|sti|amg|\bm\d|\bm[345678]\b|rs[236]|turbo|quadrifoglio|nismo|v-spec|twin turbo|spirit r|jcw|shelby|gt500|plaid|red sport/.test(trim)) base*=1.35;
    if(/base|standard|comfort|classic|1\.6|1\.8/.test(trim)) base*=.94;
    return Math.max(30000,Math.round(base/10000)*10000);
  },
  fallbackAnchor(brand,model){
    const premium=/BMW|Mercedes|Audi|Lexus|Genesis|Infiniti|Acura|Volvo|Jaguar|Land Rover/i.test(brand);
    const exotic=/Ferrari|Lamborghini|McLaren|Bentley|Rolls-Royce|Aston Martin|Maserati|Bugatti|Porsche/i.test(brand);
    const utility=/Lada|VAZ|Moskvich|ZAZ|Daewoo|Datsun/i.test(brand);
    if(exotic)return 18000000;
    if(premium)return 3300000;
    if(utility)return 950000;
    return 1900000;
  },
  estimate(car){
    const base=this.basePriceFor(car);
    const condition=this.averageCondition(car.parts||{engine:75,body:75,suspension:75,transmission:75,interior:75,electrics:75})/100;
    const partsFactor=.62+condition*.38;
    const mileage=Math.max(0,Number(car.realMileage)||0);
    const mileageFactor=1-Math.min(mileage/1200000,.32);
    const trimFactor=Number(car.trimFactor)||1;
    const t=car.tuning||{};
    const tuningFactor=(t.bodyKit?1.012:1)*(t.wheels==="premium"?1.018:t.wheels==="sport"?1.008:1)*(t.spoiler?1.006:1);
    const accidentFactor=car.accidentHistory?.86:1;
    const rareFactor=car.rare?1.12:1;
    return Math.max(GameData.MIN_CAR_PRICE,Math.round(base*partsFactor*mileageFactor*trimFactor*tuningFactor*accidentFactor*rareFactor/10000)*10000);
  },
  conditionLabel(value){if(value>=85)return"Хорошее";if(value>=65)return"Среднее";if(value>=40)return"Плохое";return"Критическое"}
};