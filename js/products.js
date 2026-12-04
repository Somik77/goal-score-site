const PRODUCTS = {
  /* Бутсы */
  b1:{name:'Nike Mercurial Vapor 16',tag:'FG · Естественный газон',badge:'Хит',price:14990,img:'images/boot-1.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  b2:{name:'Adidas Predator Edge',tag:'FG · Естественный газон',price:16990,img:'images/boot-2.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  b3:{name:'Nike Phantom GX 2',tag:'AG · Искусственный газон',price:15990,img:'images/boot-3.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  b4:{name:'Puma Future Ultimate',tag:'AG · Искусственный газон',badge:'Новинка',price:18990,img:'images/boot-4.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  b5:{name:'Adidas X Crazyfast',tag:'FG · Детские',price:13490,img:'images/boot-5.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  b6:{name:'Nike Tiempo Legend 10',tag:'IC · Зал',price:13990,img:'images/boot-6.jpg',back:'boots.html',backTitle:'Каталог бутс'},
  /* Мячи */
  m1:{name:'UCL Pro London 2026',tag:'Про · Матчевый',badge:'Хит продаж',price:16990,img:'images/ball-1.jpg',desc:'Официальный матчевый мяч. Термосклейка, стандарт FIFA Quality Pro.',back:'balls.html',backTitle:'Футбольные мячи'},
  m2:{name:'Nike Flight FIFA Pro',tag:'Про',price:15990,img:'images/ball-2.jpg',desc:'Аэродинамические канавки для стабильного полёта.',back:'balls.html',backTitle:'Футбольные мячи'},
  m3:{name:'Puma Orbita Serie A',tag:'Матчевый',price:13990,img:'images/ball-3.jpg',desc:'Официальный мяч Серии А. Точность и долговечность.',back:'balls.html',backTitle:'Футбольные мячи'},
  m4:{name:'Select Brilliant Super V26',tag:'Тренировочный',price:11990,img:'images/ball-4.jpg',desc:'Классика тренировочных мячей: 32 панели, ручная сшивка.',back:'balls.html',backTitle:'Футбольные мячи'},
  m5:{name:'Euro 24 Fussballliebe Pro',tag:'Про · Матчевый',price:14890,img:'images/ball-5.jpg',desc:'Матчевый мяч чемпионата Европы с технологией connected ball.',back:'balls.html',backTitle:'Футбольные мячи'},
  m6:{name:'DerbyStar Bundesliga APS',tag:'Матчевый',price:12490,img:'images/ball-6.jpg',desc:'Мяч Бундеслиги: баланс, мягкий контакт, яркий дизайн.',back:'balls.html',backTitle:'Футбольные мячи'},
  /* Экипировка */
  e1:{name:'Футболка «Красный дракон»',tag:'Футболки',badge:'Хит продаж',price:2490,img:'images/eq-1.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  e2:{name:'Шорты «adidas»',tag:'Шорты',price:1990,img:'images/eq-2.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  e3:{name:'Комплект «2k sport»',tag:'Комплекты',price:4990,img:'images/eq-3.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  e4:{name:'Футболка «Real madrid»',tag:'Футболки',price:2490,img:'images/eq-4.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  e5:{name:'термобелье «nike» (черный)',tag:'Шорты',price:1990,img:'images/eq-5.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  e6:{name:'Костюм «adidas»',tag:'Комплекты',price:4990,img:'images/eq-6.jpg',desc:'Polyester',back:'equipment.html',backTitle:'Футбольная экипировка'},
  /* Аксессуары */
  a1:{name:'Электрический насос Pro',tag:'Насосы',badge:'Новинка',price:4990,img:'images/acc-1.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a2:{name:'Ручной насос Classic',tag:'Насосы',price:1490,img:'images/acc-2.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a3:{name:'Иглы для насоса 5 шт.',tag:'Иглы для насоса',badge:'Хит',price:890,img:'images/acc-3.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a4:{name:'Адаптер для насоса',tag:'Насосы',price:590,img:'images/acc-4.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a5:{name:'Манометр для мяча',tag:'Инструменты',badge:'Новинка',price:1190,img:'images/acc-5.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a6:{name:'Набор игл в кейсе',tag:'Наборы · Иглы',price:1290,img:'images/acc-6.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a7:{name:'Эспандер для мяча',tag:'Эспандеры',price:490,img:'images/acc-7.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a8:{name:'Ключ для клапана',tag:'Инструменты',price:390,img:'images/acc-8.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a9:{name:'Комплект для накачки',tag:'Наборы · Насосы',price:2490,img:'images/acc-9.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a10:{name:'Электрический насос Pro',tag:'Насосы',price:4990,img:'images/acc-10.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a11:{name:'Ручной насос Classic',tag:'Насосы',price:1490,img:'images/acc-11.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'},
  a12:{name:'Иглы для насоса 5 шт.',tag:'Иглы для насоса',badge:'Хит',price:890,img:'images/acc-12.jpg',back:'accessories.html',backTitle:'Каталог аксессуаров'}
};
